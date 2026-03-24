import { NavLink } from 'react-router-dom';
import { LayoutDashboard, CalendarDays, ScanLine, LogOut, MessageSquare } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
  const { logout, user } = useAuth();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Menü Yönetimi', path: '/menu', icon: CalendarDays },
    { name: 'Turnike (Geçiş)', path: '/turnstile', icon: ScanLine },
    { name: 'Gelen Kutusu', path: '/suggestions', icon: MessageSquare }
  ];

  const navLinkStyle = ({ isActive }: { isActive: boolean }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '14px 16px',
    borderRadius: '12px',
    color: isActive ? 'white' : 'var(--text-muted)',
    background: isActive ? 'var(--primary)' : 'transparent',
    textDecoration: 'none',
    marginBottom: '8px',
    transition: 'all 0.3s ease',
    fontWeight: 500,
    boxShadow: isActive ? '0 4px 15px rgba(99, 102, 241, 0.3)' : 'none'
  });

  return (
    <div className="sidebar">
      <div style={{ marginBottom: '48px', marginTop: '16px', paddingLeft: '8px' }}>
        <h2 style={{ fontSize: '1.6rem', margin: 0, background: 'linear-gradient(to right, #6366f1, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Yemekhane</h2>
        <p className="text-muted" style={{ fontSize: '0.9rem', marginTop: '4px' }}>Yönetim Paneli</p>
      </div>

      <nav style={{ flex: 1 }}>
        {navItems.map((item) => (
          <NavLink key={item.path} to={item.path} style={navLinkStyle} end={item.path === '/'}>
            <item.icon size={20} />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '0 8px' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'linear-gradient(135deg, var(--primary), var(--accent))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1.2rem', color: 'white' }}>
            {user?.name?.charAt(0) || 'A'}
          </div>
          <div>
            <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'white' }}>{user?.name}</div>
            <div className="text-muted" style={{ fontSize: '0.8rem' }}>Admin</div>
          </div>
        </div>
        <button 
          onClick={logout} 
          style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 16px', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', border: '1px solid rgba(239, 68, 68, 0.2)', borderRadius: '12px', cursor: 'pointer', fontWeight: 500, textAlign: 'left', marginTop: '16px', transition: 'all 0.2s' }}
          onMouseOver={(e) => (e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)')}
          onMouseOut={(e) => (e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)')}
        >
          <LogOut size={20} /> Çıkış Yap
        </button>
      </div>
    </div>
  );
}
