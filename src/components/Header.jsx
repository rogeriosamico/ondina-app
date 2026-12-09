import React, { useState } from 'react';
import { cn } from "@/lib/utils";
import { ChevronLeft, Share, MapPin, Heart, Bell, User, Menu as MenuIcon, LogOut, LogIn, BookOpen } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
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
  titleAs = 'h1', // páginas com H1 próprio passam 'p'
  locationLabel,
  onLocationClick, // toque na localização (atualiza a posição)
  // beach variant
  onShare,
  onAbout,
  // shared
  onBack,
  className,
}) => {
  const isBeach = variant === 'beach';
  const TitleTag = titleAs;
  const { user, openAuthModal } = useAuth();
  const navigate = useNavigate();
  // Favoritas e Alertas ficam no menu de todas as páginas. Sem login, abrem um aviso
  // e, depois de entrar, levam à página pedida.
  const GATED_PAGES = {
    favoritas: { path: '/favoritos', description: 'Pra ver suas favoritas, entra ou cria sua conta. É grátis.' },
    alertas: { path: '/alertas', description: 'Pra ver seus alertas, entra ou cria sua conta. É grátis.' },
  };
  const [gate, setGate] = useState(null); // 'favoritas' | 'alertas' | null

  // O nome "Ondina" leva para a home de qualquer página (ex.: 404).
  const logo = (
    <h1 className="text-token-title text-[var(--text-primary)] leading-normal">
      <Link to="/" aria-label="Ondina, ir para a home" className="text-inherit no-underline">
        Ondina
      </Link>
    </h1>
  );

  const openPage = (key) => {
    if (user) navigate(GATED_PAGES[key].path);
    else setGate(key);
  };

  const handleLogout = async () => {
    await signOut();
    toast.success("Logout Realizado. Até logo!");
  };

  const menuItems = [
    ...(onAbout ? [{ label: 'Sobre a praia', icon: <BookOpen size={16} />, onClick: onAbout }] : []),
    ...(!user ? [{ label: 'Entrar', icon: <LogIn size={16} />, onClick: () => openAuthModal('login') }] : []),
    { label: 'Favoritas', icon: <Heart size={16} />, onClick: () => openPage('favoritas') },
    { label: 'Alertas', icon: <Bell size={16} />, onClick: () => openPage('alertas') },
    ...(onShare ? [{ label: 'Compartilhar', icon: <Share size={16} />, onClick: onShare }] : []),
    ...(user ? [{ label: 'Perfil', icon: <User size={16} />, onClick: () => navigate('/perfil') }] : []),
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

  const pageGate = (
    <AuthGateModal
      open={Boolean(gate)}
      onClose={() => setGate(null)}
      onConfirm={() => {
        localStorage.setItem('authFrom', GATED_PAGES[gate].path);
        setGate(null);
        openAuthModal('login');
      }}
      title="Entre ou crie sua conta"
      description={gate ? GATED_PAGES[gate].description : ''}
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
            <TitleTag
              className="text-token-title text-[var(--text-primary)] whitespace-nowrap leading-normal overflow-hidden text-ellipsis"
              title={title}
            >
              {title || 'Nome da Praia'}
            </TitleTag>
          </div>

          <Menu />
          {pageGate}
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
          {logo}
        </div>
      ) : (
        // location variant
        <div className="flex flex-col gap-[var(--spacing-xs)]">
          {onLocationClick ? (
            <button
              type="button"
              onClick={onLocationClick}
              className="flex items-center gap-1 text-token-subtitle text-[var(--text-secondary)] self-start"
            >
              <MapPin size={14} />
              <span>{locationLabel || 'Localização ativa'}</span>
            </button>
          ) : (
            <div className="flex items-center gap-1 text-token-subtitle text-[var(--text-secondary)]">
              <MapPin size={14} />
              <span>{locationLabel || 'Localização ativa'}</span>
            </div>
          )}
          {logo}
        </div>
      )}
      <Menu />
          {pageGate}
    </header>
  );
};

export default Header;
