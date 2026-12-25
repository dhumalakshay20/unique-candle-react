import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import Address from "../components/Address.jsx";
import Breadcrumb from "../components/Breadcrumb.jsx";
import Page from "../components/Page.jsx";
import WooStyles from "../components/WooStyles.jsx";
import { useStore } from "../context/store.js";
import { money } from "../data/catalog.js";
import { formatDate } from "../data/content.js";
import { orderTotals } from "../data/demo.js";
import { paths } from "../data/paths.js";
import NotFound from "./NotFound.jsx";

// DEMO ACCOUNT: there is no server, so any details log in — see login() in context/StoreProvider.jsx
const styles = ["woocommerce-layout", "woocommerce"];
const views = { dashboard: "Dashboard", orders: "Orders", "edit-address": "Addresses", "edit-account": "Account details" };

function Field({ id, label, className = "form-row-wide", required = true, ...rest }) {
  return (
    <p className={`woocommerce-form-row form-row ${className}`}>
      <label htmlFor={id}>{label}{required && <>&nbsp;<span className="required" aria-hidden="true">*</span></>}</label>
      <input type="text" className="woocommerce-Input input-text" name={id} id={id} autoComplete="off" required={required} {...rest} />
    </p>
  );
}
const Notice = ({ children }) => children && <div className="woocommerce-message" role="status">{children}</div>;
const readForm = (e) => {
  e.preventDefault();
  return Object.fromEntries(new FormData(e.currentTarget));
};

function Login() {
  const { login } = useStore();
  return (
    <div className="u-columns col2-set" id="customer_login">
      <div className="u-column1 col-1">
        <h2>Login</h2>
        <form className="woocommerce-form woocommerce-form-login login" onSubmit={(e) => login(readForm(e).username.trim())}>
          <Field id="username" label="Username or email address" autoComplete="username" />
          <Field id="password" label="Password" type="password" autoComplete="current-password" />
          <p className="form-row">
            <label className="woocommerce-form__label woocommerce-form__label-for-checkbox woocommerce-form-login__rememberme"><input className="woocommerce-form__input woocommerce-form__input-checkbox" name="rememberme" type="checkbox" /> <span>Remember me</span></label>
            <button type="submit" className="woocommerce-button button woocommerce-form-login__submit">Log in</button>
          </p>
          <p className="woocommerce-LostPassword lost_password"><Link to={paths.lostPassword}>Lost your password?</Link></p>
        </form>
      </div>
      <div className="u-column2 col-2">
        <h2>Register</h2>
        <form className="woocommerce-form woocommerce-form-register register" onSubmit={(e) => login(readForm(e).reg_email.trim())}>
          <Field id="reg_email" label="Email address" type="email" autoComplete="email" />
          <p>A link to set a new password will be sent to your email address.</p>
          <div className="woocommerce-privacy-policy-text"><p>Your personal data will be used to support your experience throughout this website, to manage access to your account, and for other purposes described in our <Link to={paths.privacy}>privacy policy</Link>.</p></div>
          <p className="woocommerce-form-row form-row"><button type="submit" className="woocommerce-Button woocommerce-button button woocommerce-form-register__submit">Register</button></p>
        </form>
      </div>
    </div>
  );
}

function LostPassword() {
  const [sent, setSent] = useState(false);
  if (sent) return <Notice>If an account exists for this address, a password reset link is on its way. <Link to={paths.account}>Back to login</Link></Notice>;
  return (
    <form className="woocommerce-ResetPassword lost_reset_password" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <p>Lost your password? Please enter your username or email address. You will receive a link to create a new password via email.</p>
      <Field id="user_login" label="Username or email" autoComplete="username" className="form-row-first" />
      <div className="clear"></div>
      <p className="woocommerce-form-row form-row"><button type="submit" className="woocommerce-Button button">Reset password</button></p>
    </form>
  );
}

function Dashboard() {
  const { account, logout } = useStore();
  const name = <strong>{account.displayName}</strong>;
  return (
    <>
      <p>Hello {name} (not {name}? <Link to={paths.account} onClick={logout}>Log out</Link>)</p>
      <p>From your account dashboard you can view your <Link to={paths.accountView("orders")}>recent orders</Link>, manage your <Link to={paths.accountView("edit-address")}>shipping and billing addresses</Link>, and <Link to={paths.accountView("edit-account")}>edit your password and account details</Link>.</p>
    </>
  );
}

function Orders() {
  const { orders } = useStore();
  return (
    <table className="woocommerce-orders-table shop_table shop_table_responsive my_account_orders account-orders-table">
      <thead><tr>{["Order", "Date", "Status", "Total", "Actions"].map((title) => <th scope="col" key={title}>{title}</th>)}</tr></thead>
      <tbody>
        {orders.map((order) => {
          const { total, count } = orderTotals(order);
          return (
            <tr className="woocommerce-orders-table__row order" key={order.no}>
              <th scope="row" data-title="Order"><Link to={paths.order(order.no)}>#{order.no}</Link></th>
              <td data-title="Date">{formatDate(order.date)}</td>
              <td data-title="Status">{order.status}</td>
              <td data-title="Total">{money(total)} for {count} item{count > 1 && "s"}</td>
              <td data-title="Actions"><Link to={paths.order(order.no)} className="woocommerce-button button view" aria-label={`View order number ${order.no}`}>View</Link></td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

const addressFields = [
  { id: "first_name", label: "First name", autoComplete: "given-name", className: "form-row-first" },
  { id: "last_name", label: "Last name", autoComplete: "family-name", className: "form-row-last" },
  { id: "address_1", label: "Address", autoComplete: "address-line1" },
  { id: "address_2", label: "Apartment, suite, etc.", autoComplete: "address-line2", required: false },
  { id: "city", label: "City", autoComplete: "address-level2", className: "form-row-first" },
  { id: "state", label: "Emirate", autoComplete: "address-level1", className: "form-row-last" },
  { id: "phone", label: "Phone", type: "tel", autoComplete: "tel", required: false },
];

function Addresses() {
  const { addresses, setAddress } = useStore();
  const [editing, setEditing] = useState(null); // billing | shipping
  const [saved, setSaved] = useState(false);

  if (editing) {
    const save = (e) => {
      setAddress(editing, { ...addresses[editing], ...readForm(e) });
      setEditing(null);
      setSaved(true);
    };
    return (
      <form className="woocommerce-EditAccountForm edit-address" onSubmit={save}>
        <h2>{editing === "billing" ? "Billing" : "Shipping"} address</h2>
        {addressFields.map((field) => <Field key={field.id} {...field} defaultValue={addresses[editing][field.id]} />)}
        <p className="woocommerce-form-row form-row"><button type="submit" className="woocommerce-Button button">Save address</button></p>
      </form>
    );
  }
  return (
    <>
      <Notice>{saved && "Address changed successfully."}</Notice>
      <p>The following addresses will be used on the checkout page by default.</p>
      <div className="u-columns woocommerce-Addresses col2-set addresses">
        {[["billing", "Billing address"], ["shipping", "Shipping address"]].map(([type, label], i) => (
          <div className={`u-column${i + 1} col-${i + 1} woocommerce-Address`} key={type}>
            <header className="woocommerce-Address-title title"><h2>{label}</h2><a href={`#${type}`} role="button" className="edit" onClick={(e) => { e.preventDefault(); setEditing(type); }}>Edit {label}</a></header>
            <Address value={addresses[type]} />
          </div>
        ))}
      </div>
    </>
  );
}

function AccountDetails() {
  const { account, updateAccount } = useStore();
  const [message, setMessage] = useState(null); // { ok, text }

  const save = (e) => {
    const data = readForm(e);
    if (data.password_1 !== data.password_2) {
      setMessage({ ok: false, text: "New passwords do not match." });
      return;
    }
    // TODO: change the password on the server; it is never stored here
    updateAccount({ firstName: data.first_name, lastName: data.last_name, displayName: data.display_name, email: data.account_email });
    setMessage({ ok: true, text: "Account details changed successfully." });
  };

  return (
    <>
      {message && (message.ok ? <Notice>{message.text}</Notice> : <div className="woocommerce-error" role="alert">{message.text}</div>)}
      <form className="woocommerce-EditAccountForm edit-account" onSubmit={save}>
        <Field id="first_name" label="First name" autoComplete="given-name" className="form-row-first" defaultValue={account.firstName} />
        <Field id="last_name" label="Last name" autoComplete="family-name" className="form-row-last" defaultValue={account.lastName} />
        <div className="clear"></div>
        <Field id="display_name" label="Display name" defaultValue={account.displayName} />
        <Field id="account_email" label="Email address" type="email" autoComplete="email" defaultValue={account.email} />
        <fieldset>
          <legend>Password change</legend>
          <Field id="password_current" label="Current password (leave blank to leave unchanged)" type="password" autoComplete="current-password" required={false} />
          <Field id="password_1" label="New password (leave blank to leave unchanged)" type="password" autoComplete="new-password" required={false} />
          <Field id="password_2" label="Confirm new password" type="password" autoComplete="new-password" required={false} />
        </fieldset>
        <p><button type="submit" className="woocommerce-Button button">Save changes</button></p>
      </form>
    </>
  );
}

const screens = { dashboard: Dashboard, orders: Orders, "edit-address": Addresses, "edit-account": AccountDetails };

function SignedIn({ view }) {
  const { logout } = useStore();
  const navigate = useNavigate();
  const Screen = screens[view];
  const item = "woocommerce-MyAccount-navigation-link";
  return (
    <>
      <nav className="woocommerce-MyAccount-navigation" aria-label="Account pages">
        <ul>
          {Object.entries(views).map(([key, label]) => (
            <li className={`${item}${key === view ? " is-active" : ""}`} key={key}><Link to={key === "dashboard" ? paths.account : paths.accountView(key)} aria-current={key === view ? "page" : undefined}>{label}</Link></li>
          ))}
          <li className={item}><Link to={paths.wishlist}>Wishlist</Link></li>
          <li className={item}><Link to={paths.account} onClick={(e) => { e.preventDefault(); logout(); navigate(paths.account); }}>Log out</Link></li>
        </ul>
      </nav>
      <div className="woocommerce-MyAccount-content"><Screen /></div>
    </>
  );
}

export default function Account() {
  const { view = "dashboard" } = useParams();
  const { account } = useStore();
  const lostPassword = view === "lost-password";
  if (!lostPassword && !Object.hasOwn(views, view)) return <NotFound />;
  const signedIn = account && !lostPassword;
  const title = lostPassword ? "Lost Password" : signedIn ? "My Account" : "Login / Register";

  return (
    <WooStyles names={styles}>
      <Page title={title} smooth={false} bodyClass={`woocommerce-account woocommerce-page${signedIn ? " logged-in" : ""}`}>
        <section className="woo--page" id="woo-page">
          <div className="container">
            <div className="woo--head">
              <Breadcrumb items={[["Home", "/"], [title]]} className="large" />
              <h1 className="woo--title">{title}</h1>
            </div>
            <div className="woo--content">
              <div className="woocommerce">{lostPassword ? <LostPassword /> : signedIn ? <SignedIn view={view} /> : <Login />}</div>
            </div>
          </div>
        </section>
      </Page>
    </WooStyles>
  );
}
