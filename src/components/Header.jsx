import React, { useState } from 'react';
import { cn } from "@/lib/utils";
import { ChevronLeft, Share, MapPin, Heart, Bell, Menu as MenuIcon, LogOut, LogIn } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/context/AuthContext";
import { signOut } from "@/lib/auth";
import AuthGateModal from "@/components/AuthGateModal";

const Header = ({
  variant = 'default',
  title,
  locationLabel,
  // beach variant
  onShare,
  // shared
  onBack,
  onFavorites,
  className,
}) => {
  const isBeach = variant === 'beach';
  const { user, openAuthModal } = useAuth();
  const navigate = useNavigate();
  // "Alertas" sem login: mesmo comportamento de "Ver favoritas" (aviso → login → /alertas).
  const [alertsGateOpen, setAlertsGateOpen] = useState(false);

  const openAlerts = () => {
    if (user) navigate('/alertas');
    else setAlertsGateOpen(true);
  };

  const handleLogout = async () => {
    await signOut();
    toast.success("Logout Realizado. Até logo!");
  };

  const menuItems = [
    ...(!user ? [{ label: 'Entrar', icon: <LogIn size={16} />, onClick: () => openAuthModal('login') }] : []),
    ...(onFavorites ? [{ label: 'Ver favoritas', icon: <Heart size={16} />, onClick: onFavorites }] : []),
    { label: 'Alertas', icon: <Bell size={16} />, onClick: openAlerts },
    ...(onShare ? [{ label: 'Compartilhar', icon: <Share size={16} />, onClick: onShare }] : []),
    ...(user ? [{ label: 'Sair', icon: <LogOut size={16} />, onClick: handleLogout }] : []),
  ];

  const Menu = () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full h-[var(--touch-target)] w-[var(--touch-target)] [&_svg]:!size-[22px]"
          aria-label="Menu"
        >
          <MenuIcon size={22} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {menuItems.map(({ label, icon, onClick }) => (
          <DropdownMenuItem key={label} onClick={onClick}>
            {icon}
            {label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );

  const alertsGate = (
    <AuthGateModal
      open={alertsGateOpen}
      onClose={() => setAlertsGateOpen(false)}
      onConfirm={() => {
        setAlertsGateOpen(false);
        localStorage.setItem('authFrom', '/alertas');
        openAuthModal('login');
      }}
      title="Entre ou crie sua conta"
      description="Pra ver seus alertas, entra ou cria sua conta. É grátis."
      ctaLabel="Entrar ou cadastrar"
    />
  );

  if (isBeach) {
    return (
      <header className={cn("flex items-start w-full p-[var(--spacing-md)] border-b border-[var(--border-primary)] justify-between", className)}>
        <div className="flex items-center justify-between w-full">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full h-[var(--touch-target)] w-[var(--touch-target)] shrink-0 [&_svg]:!size-[22px]"
            onClick={onBack}
            aria-label="Voltar"
          >
            <ChevronLeft size={22} />
          </Button>

          <div className="flex items-center gap-1 flex-1 min-w-0 justify-center">
            <h1
              className="text-token-title text-[var(--text-primary)] whitespace-nowrap leading-normal overflow-hidden text-ellipsis"
              title={title}
            >
              {title || 'Nome da Praia'}
            </h1>
          </div>

          <Menu />
          {alertsGate}
        </div>
      </header>
    );
  }

  return (
    <header
      className={cn(
        "flex items-center justify-between w-full p-[var(--spacing-md)]",
        className
      )}
    >
      {variant === 'default' ? (
        <div className="flex items-center gap-2">
          <h1 className="text-token-title text-[var(--text-primary)] leading-normal">
            Ondina
          </h1>
        </div>
      ) : (
        // location variant
        <div className="flex flex-col gap-[var(--spacing-xs)]">
          <div className="flex items-center gap-1 text-token-subtitle text-[var(--text-secondary)]">
            <MapPin size={14} />
            <span>{locationLabel || 'Localização ativa'}</span>
          </div>
          <h1 className="text-token-title text-[var(--text-primary)] leading-normal">
            Ondina
          </h1>
        </div>
      )}
      <Menu />
          {alertsGate}
    </header>
  );
};

export default Header;
