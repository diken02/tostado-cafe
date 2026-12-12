import { useMemo, useState } from 'react';
import {
  Link,
  Navigate,
  NavLink,
  Outlet,
  Route,
  Routes,
  useLocation,
  useNavigate
} from 'react-router-dom';
import {
  clients,
  employees,
  initialComments,
  initialSuggestions,
  inventory,
  products,
  tables
} from './data.js';

const money = (value) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0
  }).format(value);

function HomePage() {
  return (
    <main className="home-page">
      <section className="home-content">
        <div className="home-logo" aria-hidden="true">☕</div>
        <div className="home-title">
          <h1>Tostado</h1>
          <span>CAFETERÍA</span>
          <p>¿Qué deseas tomar?</p>
        </div>
        <Link className="primary-action" to="/pedido">
          <span aria-hidden="true">▣</span> Ver Menú y Ordenar
        </Link>
        <p className="home-caption">Explora nuestro menú y realiza tu pedido.</p>
        <div className="home-divider" />
        <Link className="staff-link" to="/login">
          <span aria-hidden="true">♙</span> Acceso del personal
        </Link>
      </section>
      <footer>© 2026 Tostado Cafetería - Todos los derechos reservados</footer>
    </main>
  );
}

function LoginPage({ onLogin }) {
  const navigate = useNavigate();
  const [error, setError] = useState('');

  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const username = String(data.get('usuario') || '').trim();
    const password = String(data.get('contrasena') || '');

    if (!username || !password) {
      setError('Completa usuario y contraseña.');
      return;
    }
    if (username !== 'admin' || password !== 'admin123') {
      setError('Credenciales incorrectas.');
      return;
    }

    onLogin({ name: 'Administrador Demo', role: 'administrador', username });
    navigate('/dashboard', { replace: true });
  }

  return (
    <main className="login-page">
      <section className="login-hero">
        <span className="eyebrow">SISTEMA DE CAFETERÍA</span>
        <h1>Tostado</h1>
        <p>Gestiona pedidos, productos, inventario, mesas y clientes desde un solo lugar.</p>
      </section>
      <section className="login-panel">
        <form className="login-card" onSubmit={submit}>
          <span className="login-icon" aria-hidden="true">♙</span>
          <h2>Acceso del personal</h2>
          <p>Ingresa tus credenciales para continuar.</p>
          {error && <div className="form-error" role="alert">{error}</div>}
          <label>
            Usuario
            <input name="usuario" autoComplete="username" required />
          </label>
          <label>
            Contraseña
            <input name="contrasena" type="password" autoComplete="current-password" required />
          </label>
          <button type="submit">Ingresar al sistema</button>
          <small>Demo: admin / admin123</small>
        </form>
      </section>
    </main>
  );
}

function PublicOrderPage() {
  const [category, setCategory] = useState('Todos');
  const [cart, setCart] = useState({});
  const [orderType, setOrderType] = useState('local');
  const [tableNumber, setTableNumber] = useState('1');
  const [cartOpen, setCartOpen] = useState(false);
  const [status, setStatus] = useState('');
  const [ticket, setTicket] = useState(null);
  const [comments, setComments] = useState(initialComments);
  const [suggestions, setSuggestions] = useState(initialSuggestions);

  const visibleProducts = useMemo(
    () => category === 'Todos' ? products : products.filter((item) => item.category === category),
    [category]
  );
  const cartItems = products.filter((item) => cart[item.id]);
  const count = cartItems.reduce((sum, item) => sum + cart[item.id], 0);
  const total = cartItems.reduce((sum, item) => sum + item.price * cart[item.id], 0);

  function changeQuantity(id, delta) {
    setCart((current) => {
      const next = Math.max(0, (current[id] || 0) + delta);
      const result = { ...current };
      if (next === 0) delete result[id];
      else result[id] = next;
      return result;
    });
  }

  function checkout(event) {
    event.preventDefault();
    if (count === 0) {
      setStatus('Agrega al menos un producto a tu pedido.');
      return;
    }
    setTicket({
      orderId: 1000 + count,
      turn: 20 + count,
      type: orderType === 'local' ? `Consumo local · Mesa ${tableNumber}` : 'Para llevar'
    });
    setCart({});
    setStatus('');
  }

  function submitComment(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('nombre') || '').trim();
    const message = String(data.get('mensaje') || '').trim();
    if (!name || !message) return;
    setComments((current) => [...current, { id: Date.now(), name, message }]);
    event.currentTarget.reset();
  }

  function submitSuggestion(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('nombre') || '').trim();
    const message = String(data.get('mensaje') || '').trim();
    if (!name || !message) return;
    setSuggestions((current) => [...current, { id: Date.now(), name, message }]);
    event.currentTarget.reset();
  }

  return (
    <main className="order-page">
      <header className="order-header">
        <Link className="back-link" to="/" aria-label="Volver al inicio">←</Link>
        <Link className="order-brand" to="/pedido">
          <span>☕</span>
          <strong>Tostado Cafetería<small>Haz tu pedido</small></strong>
        </Link>
        <a href="#feedback" className="feedback-link">💬 Sugerencias</a>
        <button className="cart-button" type="button" onClick={() => setCartOpen(true)}>
          🛒 Mi pedido <b>{count}</b>
        </button>
      </header>

      <nav className="category-bar" aria-label="Categorías">
        {['Todos', 'Bebidas Frías', 'Repostería', 'Sándwiches'].map((item) => (
          <button
            key={item}
            className={category === item ? 'active' : ''}
            type="button"
            onClick={() => setCategory(item)}
          >
            {item === 'Todos' ? '☕ Todos' : item === 'Bebidas Frías' ? '🥤 Bebidas Frías' : item === 'Repostería' ? '🍰 Repostería' : '🥪 Sándwiches'}
          </button>
        ))}
      </nav>

      <section className="menu-intro">
        <span>PREPARADO AL MOMENTO</span>
        <h1>¿Qué deseas tomar?</h1>
        <p>Elige tus favoritos y agrégalos a tu pedido.</p>
      </section>
      <section className="product-grid" aria-label="Productos">
        {visibleProducts.map((item) => (
          <article className="order-card" key={item.id}>
            <div className="order-card-emoji" aria-hidden="true">{item.emoji}</div>
            <div>
              <h2>{item.name}</h2>
              <p>{item.description}</p>
              <div className="order-card-bottom">
                <strong>{money(item.price)}</strong>
                <button
                  type="button"
                  aria-label={`Agregar ${item.name}`}
                  onClick={() => changeQuantity(item.id, 1)}
                >
                  +
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {status && <div className="order-status" role="alert">{status}</div>}

      <section className="feedback-section" id="feedback">
        <div>
          <h2>Comentarios</h2>
          <form onSubmit={submitComment}>
            <input name="nombre" maxLength={80} placeholder="Tu nombre" required />
            <textarea name="mensaje" maxLength={500} rows={3} placeholder="Escribe tu comentario" required />
            <button type="submit">Publicar comentario</button>
          </form>
          <div className="comment-list">
            {comments.map((item) => <p key={item.id}><strong>{item.name}:</strong> {item.message}</p>)}
          </div>
        </div>
        <div>
          <h2>Sugerencias privadas</h2>
          <p>Solo la administración puede verlas.</p>
          <form onSubmit={submitSuggestion}>
            <input name="nombre" maxLength={80} placeholder="Tu nombre" required />
            <textarea name="mensaje" maxLength={500} rows={3} placeholder="Escribe tu sugerencia" required />
            <button type="submit">Enviar sugerencia</button>
          </form>
          <small>{suggestions.length} sugerencia(s) registrada(s) en esta sesión.</small>
        </div>
      </section>

      {cartOpen && <button className="drawer-overlay" type="button" aria-label="Cerrar pedido" onClick={() => setCartOpen(false)} />}
      <aside className={`cart-drawer ${cartOpen ? 'open' : ''}`} aria-label="Pedido actual">
        <div className="drawer-head">
          <button type="button" onClick={() => setCartOpen(false)} aria-label="Cerrar">←</button>
          <h2>Tu pedido</h2>
          <button type="button" onClick={() => setCart({})}>Vaciar</button>
        </div>
        <form onSubmit={checkout}>
          <label>Nombre (opcional)<input name="customer" placeholder="Ej: Ana García" /></label>
          <fieldset>
            <legend>Tipo de pedido</legend>
            <label><input type="radio" name="orderType" value="local" checked={orderType === 'local'} onChange={() => setOrderType('local')} /> En el local</label>
            <label><input type="radio" name="orderType" value="takeaway" checked={orderType === 'takeaway'} onChange={() => setOrderType('takeaway')} /> Para llevar</label>
          </fieldset>
          {orderType === 'local' && (
            <label>Mesa
              <select value={tableNumber} onChange={(event) => setTableNumber(event.target.value)}>
                {tables.map((item) => <option key={item.id} value={item.number}>{item.number} · {item.capacity} personas</option>)}
              </select>
            </label>
          )}
          <fieldset>
            <legend>Pago</legend>
            <label><input type="radio" name="payment" value="efectivo" defaultChecked /> Efectivo</label>
            <label><input type="radio" name="payment" value="tarjeta" /> Tarjeta</label>
            <label><input type="radio" name="payment" value="qr" /> Código QR</label>
          </fieldset>
          <div className="cart-items">
            {cartItems.length === 0 ? <p>Tu pedido está vacío.</p> : cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <div><strong>{item.name}</strong><span>{money(item.price)}</span></div>
                <div>
                  <button type="button" onClick={() => changeQuantity(item.id, -1)} aria-label={`Quitar una unidad de ${item.name}`}>−</button>
                  <b>{cart[item.id]}</b>
                  <button type="button" onClick={() => changeQuantity(item.id, 1)} aria-label={`Agregar una unidad de ${item.name}`}>+</button>
                </div>
              </div>
            ))}
          </div>
          <div className="drawer-total"><span>Total</span><strong>{money(total)}</strong></div>
          <button className="checkout-button" type="submit">Confirmar pedido</button>
        </form>
      </aside>

      {ticket && (
        <div className="ticket-modal" role="dialog" aria-modal="true" aria-labelledby="ticket-title">
          <div className="ticket-card">
            <span>✓</span>
            <h2 id="ticket-title">Pedido registrado</h2>
            <strong>{ticket.turn}</strong>
            <p>Tu número de turno de espera</p>
            <p>Pedido #{ticket.orderId} · {ticket.type}</p>
            <button type="button" onClick={() => setTicket(null)}>Entendido</button>
          </div>
        </div>
      )}
    </main>
  );
}

function AdminLayout({ auth, onLogout }) {
  const navigate = useNavigate();
  function logout() {
    onLogout();
    navigate('/', { replace: true });
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <Link className="admin-brand" to="/dashboard"><span>☕</span><strong>Tostado<small>{auth.role}</small></strong></Link>
        <nav>
          <NavLink to="/dashboard">▦ Administración</NavLink>
          <NavLink to="/pos">▣ Punto de Venta</NavLink>
          <NavLink to="/mesas">♧ Mesas</NavLink>
          <NavLink to="/productos">☕ Productos</NavLink>
          <NavLink to="/inventario">▤ Inventario</NavLink>
          <NavLink to="/clientes">♙ Clientes</NavLink>
          <NavLink to="/reportes">▥ Informes</NavLink>
          {auth.role === 'administrador' && <NavLink to="/comentarios">💬 Comentarios</NavLink>}
          <NavLink to="/cuentas">⚙ Cuentas</NavLink>
        </nav>
        <button type="button" onClick={logout}>Salir</button>
      </aside>
      <main className="admin-main">
        <header className="admin-topbar">
          <div><strong>Tostado Cafetería</strong><small>Panel administrativo</small></div>
          <span>{auth.name}</span>
        </header>
        <Outlet />
      </main>
    </div>
  );
}

function ProtectedRoute({ auth }) {
  const location = useLocation();
  return auth ? <Outlet /> : <Navigate to="/login" replace state={{ from: location }} />;
}

function PageHeading({ title, description, action }) {
  return (
    <div className="page-heading">
      <div><span>GESTIÓN TOSTADO</span><h1>{title}</h1><p>{description}</p></div>
      {action && <button type="button">{action}</button>}
    </div>
  );
}

function DashboardPage() {
  return (
    <section className="admin-content">
      <PageHeading title="Dashboard" description="Resumen operativo del día." />
      <div className="metric-grid">
        <article><span>Ventas hoy</span><strong>$ 0</strong><small>↗ 0.0% vs ayer</small></article>
        <article><span>Pedidos hoy</span><strong>0</strong><small>Registros del día</small></article>
        <article><span>Ticket promedio</span><strong>$ 0</strong><small>Por pedido entregado</small></article>
        <article><span>Productos</span><strong>{products.length}</strong><small>Disponibles</small></article>
      </div>
      <div className="status-grid">
        <article><span>EN PRODUCCIÓN</span><strong>0</strong><small>Pedidos pendientes</small></article>
        <article><span>ENTREGADOS</span><strong>0</strong><small>Listos para entregar</small></article>
      </div>
      <section className="panel"><h2>Últimas ventas del día</h2><div className="empty-panel">▦<p>Sin ventas registradas hoy</p></div></section>
    </section>
  );
}

function PosPage() {
  const [cart, setCart] = useState({});
  const selected = products.filter((item) => cart[item.id]);
  const total = selected.reduce((sum, item) => sum + item.price * cart[item.id], 0);

  function add(id) {
    setCart((current) => ({ ...current, [id]: (current[id] || 0) + 1 }));
  }

  return (
    <section className="admin-content">
      <PageHeading title="Punto de Venta" description="Selecciona productos para crear un pedido." />
      <div className="pos-layout">
        <div className="pos-products">
          {products.map((item) => (
            <article key={item.id}>
              <span>{item.emoji}</span>
              <h2>{item.name}</h2>
              <strong>{money(item.price)}</strong>
              <button type="button" onClick={() => add(item.id)}>Agregar</button>
            </article>
          ))}
        </div>
        <aside className="pos-cart">
          <h2>Pedido actual</h2>
          {selected.length === 0 ? <p>Agrega productos.</p> : selected.map((item) => (
            <div key={item.id}><span>{item.name} × {cart[item.id]}</span><strong>{money(item.price * cart[item.id])}</strong></div>
          ))}
          <footer><span>Total</span><strong>{money(total)}</strong></footer>
        </aside>
      </div>
    </section>
  );
}

function TablesPage() {
  return (
    <section className="admin-content">
      <PageHeading title="Mesas" description="Consulta disponibilidad y capacidad." />
      <div className="table-grid">
        {tables.map((item) => (
          <article key={item.id}>
            <span>{item.number}</span>
            <h2>Mesa {item.number}</h2>
            <p>Capacidad: {item.capacity}</p>
            <b className="available">{item.status}</b>
          </article>
        ))}
      </div>
    </section>
  );
}

function CrudPage({ title, description, initialRows, fields, columns }) {
  const [rows, setRows] = useState(initialRows);
  const [message, setMessage] = useState('');

  function save(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const id = Number(data.get('id') || 0);
    const record = {};
    fields.forEach((field) => {
      const raw = data.get(field.name);
      record[field.name] = field.parse ? field.parse(raw) : String(raw || '').trim();
    });

    if (id) {
      setRows((current) => current.map((item) => item.id === id ? { ...item, ...record } : item));
      setMessage(`Registro ${id} actualizado.`);
    } else {
      const nextId = Math.max(0, ...rows.map((item) => item.id)) + 1;
      setRows((current) => [...current, { id: nextId, ...record }]);
      setMessage(`Registro ${nextId} creado.`);
    }
    event.currentTarget.reset();
  }

  function remove(id) {
    if (window.confirm('¿Eliminar este registro?')) {
      setRows((current) => current.filter((item) => item.id !== id));
      setMessage(`Registro ${id} eliminado.`);
    }
  }

  return (
    <section className="admin-content">
      <PageHeading title={title} description={description} />
      {message && <div className="success-message" role="status">{message}</div>}
      <section className="panel form-panel">
        <h2>Crear o actualizar registro</h2>
        <form onSubmit={save}>
          <label>ID para actualizar<input name="id" type="number" min="1" /></label>
          {fields.map((field) => (
            <label key={field.name}>
              {field.label}
              {field.options ? (
                <select name={field.name} required={field.required}>
                  {field.options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                </select>
              ) : (
                <input
                  name={field.name}
                  type={field.type || 'text'}
                  step={field.step}
                  required={field.required}
                  maxLength={field.maxLength}
                />
              )}
            </label>
          ))}
          <button type="submit">Guardar registro</button>
        </form>
      </section>
      <section className="panel table-panel">
        <div className="table-wrap">
          <table>
            <thead><tr>{columns.map((column) => <th key={column.key}>{column.label}</th>)}<th>Acciones</th></tr></thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  {columns.map((column) => <td key={column.key}>{column.format ? column.format(row[column.key]) : String(row[column.key])}</td>)}
                  <td><button className="danger" type="button" onClick={() => remove(row.id)}>Eliminar</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  );
}

function ProductsPage() {
  const fields = [
    { name: 'name', label: 'Nombre', required: true, maxLength: 120 },
    { name: 'description', label: 'Descripción', required: true, maxLength: 500 },
    { name: 'price', label: 'Precio', type: 'number', step: '0.01', required: true, parse: Number },
    { name: 'category', label: 'Categoría', required: true },
    { name: 'emoji', label: 'Icono', required: true }
  ];
  return (
    <CrudPage
      title="Productos"
      description="Gestiona el menú disponible."
      initialRows={products}
      fields={fields}
      columns={[
        { key: 'id', label: 'ID' },
        { key: 'name', label: 'Nombre' },
        { key: 'description', label: 'Descripción' },
        { key: 'price', label: 'Precio', format: money },
        { key: 'category', label: 'Categoría' }
      ]}
    />
  );
}

function InventoryPage() {
  const fields = [
    { name: 'name', label: 'Nombre', required: true },
    { name: 'quantity', label: 'Cantidad', type: 'number', step: '0.001', required: true, parse: Number },
    { name: 'unit', label: 'Unidad', required: true },
    { name: 'minimum', label: 'Nivel mínimo', type: 'number', step: '0.001', required: true, parse: Number },
    { name: 'cost', label: 'Costo', type: 'number', step: '0.0001', required: true, parse: Number },
    { name: 'active', label: 'Activo', options: [{ value: 'true', label: 'Sí' }, { value: 'false', label: 'No' }], parse: (value) => value === 'true' }
  ];
  return (
    <CrudPage
      title="Inventario"
      description="Controla insumos y niveles mínimos."
      initialRows={inventory}
      fields={fields}
      columns={[
        { key: 'id', label: 'ID' },
        { key: 'name', label: 'Nombre' },
        { key: 'quantity', label: 'Cantidad' },
        { key: 'unit', label: 'Unidad' },
        { key: 'minimum', label: 'Mínimo' },
        { key: 'cost', label: 'Costo', format: money },
        { key: 'active', label: 'Activo', format: (value) => value ? 'Sí' : 'No' }
      ]}
    />
  );
}

function ClientsPage() {
  const fields = [
    { name: 'name', label: 'Nombre', required: true },
    { name: 'phone', label: 'Teléfono' },
    { name: 'email', label: 'Email', type: 'email' },
    { name: 'points', label: 'Puntos', type: 'number', parse: Number },
    { name: 'total', label: 'Total compras', type: 'number', step: '0.01', parse: Number }
  ];
  return (
    <CrudPage
      title="Clientes"
      description="Gestiona clientes y programa de puntos."
      initialRows={clients}
      fields={fields}
      columns={[
        { key: 'id', label: 'ID' },
        { key: 'name', label: 'Nombre' },
        { key: 'phone', label: 'Teléfono' },
        { key: 'email', label: 'Email' },
        { key: 'points', label: 'Puntos' },
        { key: 'total', label: 'Compras', format: money }
      ]}
    />
  );
}

function AccountsPage() {
  const [rows, setRows] = useState(employees);
  const [message, setMessage] = useState('');

  function save(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const id = Number(data.get('id') || 0);
    const record = {
      name: String(data.get('name') || '').trim(),
      role: String(data.get('role') || 'barista'),
      username: String(data.get('username') || '').trim(),
      shift: String(data.get('shift') || 'manana'),
      active: data.get('active') === 'true'
    };
    if (id) setRows((current) => current.map((item) => item.id === id ? { ...item, ...record } : item));
    else setRows((current) => [...current, { id: Math.max(0, ...current.map((item) => item.id)) + 1, ...record }]);
    setMessage(id ? `Cuenta ${id} actualizada.` : 'Cuenta creada.');
    event.currentTarget.reset();
  }

  return (
    <section className="admin-content">
      <PageHeading title="Cuentas" description="Administra usuarios y roles." />
      {message && <div className="success-message" role="status">{message}</div>}
      <div className="account-grid">
        {rows.map((item) => (
          <article key={item.id}>
            <span className="account-avatar">{item.role === 'administrador' ? '◇' : item.role === 'cajero' ? '▰' : '♨'}</span>
            <h2>{item.name}</h2>
            <p>@{item.username} · {item.role}</p>
            <b>{item.active ? 'Activo' : 'Inactivo'}</b>
          </article>
        ))}
      </div>
      <section className="panel form-panel">
        <h2>Crear o actualizar cuenta</h2>
        <form onSubmit={save}>
          <label>ID para actualizar<input name="id" type="number" min="1" /></label>
          <label>Nombre<input name="name" required /></label>
          <label>Rol<select name="role"><option value="administrador">Administrador</option><option value="cajero">Cajero</option><option value="barista">Barista</option><option value="mesero">Mesero</option></select></label>
          <label>Usuario<input name="username" required /></label>
          <label>Turno<select name="shift"><option value="manana">Mañana</option><option value="tarde">Tarde</option><option value="noche">Noche</option></select></label>
          <label>Activo<select name="active"><option value="true">Sí</option><option value="false">No</option></select></label>
          <button type="submit">Guardar cuenta</button>
        </form>
      </section>
    </section>
  );
}

function ReportsPage() {
  return (
    <section className="admin-content">
      <PageHeading title="Informes" description="Indicadores de ventas e inventario." />
      <div className="metric-grid">
        <article><span>Ventas hoy</span><strong>$ 0</strong></article>
        <article><span>Pedidos</span><strong>0</strong></article>
        <article><span>Ticket promedio</span><strong>$ 0</strong></article>
      </div>
      <section className="panel report-panel">
        <h2>Ventas por día</h2>
        <div className="bar-chart" aria-label="Gráfico de ventas">
          {[20, 35, 28, 50, 42, 65, 48].map((height, index) => <span key={index} style={{ height: `${height}%` }} />)}
        </div>
      </section>
    </section>
  );
}

function FeedbackAdminPage() {
  const [comments] = useState(initialComments);
  const [suggestions] = useState(initialSuggestions);
  return (
    <section className="admin-content">
      <PageHeading title="Comentarios y sugerencias" description="Comentarios públicos y sugerencias privadas." />
      <section className="panel">
        <h2>Comentarios públicos</h2>
        {comments.map((item) => <p key={item.id}><strong>{item.name}:</strong> {item.message}</p>)}
      </section>
      <section className="panel">
        <h2>Sugerencias privadas</h2>
        {suggestions.map((item) => <p key={item.id}><strong>{item.name}:</strong> {item.message}</p>)}
      </section>
    </section>
  );
}

export function AppRoutes({ auth, onLogin, onLogout }) {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage onLogin={onLogin} />} />
      <Route path="/pedido" element={<PublicOrderPage />} />
      <Route element={<ProtectedRoute auth={auth} />}>
        <Route element={<AdminLayout auth={auth} onLogout={onLogout} />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/pos" element={<PosPage />} />
          <Route path="/mesas" element={<TablesPage />} />
          <Route path="/productos" element={<ProductsPage />} />
          <Route path="/inventario" element={<InventoryPage />} />
          <Route path="/clientes" element={<ClientsPage />} />
          <Route path="/reportes" element={<ReportsPage />} />
          <Route path="/cuentas" element={<AccountsPage />} />
          <Route path="/comentarios" element={<FeedbackAdminPage />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  const [auth, setAuth] = useState(() => {
    const saved = localStorage.getItem('tostado_session');
    return saved ? JSON.parse(saved) : null;
  });

  function login(session) {
    localStorage.setItem('tostado_session', JSON.stringify(session));
    setAuth(session);
  }

  function logout() {
    localStorage.removeItem('tostado_session');
    setAuth(null);
  }

  return <AppRoutes auth={auth} onLogin={login} onLogout={logout} />;
}
