/**
 * Contrato de props de los componentes compartidos.
 *
 * Esto NO implementa los componentes (eso lo hace cada quien según el reparto),
 * solo fija la forma de sus props para que todas trabajemos con la misma
 * interfaz y los genéricos NO lleven lógica de negocio adentro: reciben todo
 * por props, como exige la guía del taller.
 *
 * Ubicación de implementaciones:
 *  - UI base (Button, Card, Badge, Avatar, Modal, Skeleton): Jisell
 *  - Formularios (InputText, InputPassword, Alert): Sofía
 *  - Paginación y navegación (Pagination, EmptyState, Navbar, UserMenu): Juliana / Sofía
 */

import type { ReactNode } from 'react';
import type { User } from '@/types/auth';

/* ----------------------------- UI base (Jisell) ---------------------------- */

export interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  type?: 'button' | 'submit';
  loading?: boolean; // estado de carga: muestra spinner y deshabilita
  disabled?: boolean;
  /** Ocupa todo el ancho disponible, como los botones de los formularios. */
  fullWidth?: boolean;
  onClick?: () => void;
}

export interface CardProps {
  children: ReactNode;
  className?: string;
}

export interface CardHeaderProps {
  title: string;
  subtitle?: string;
  action?: ReactNode; // p. ej. un botón a la derecha del encabezado
}

export interface CardBodyProps {
  children: ReactNode;
}

export interface BadgeProps {
  children: ReactNode;
  tone?: 'neutral' | 'success' | 'warning' | 'danger';
}

export interface AvatarProps {
  name: string; // se usa para iniciales y alt de accesibilidad
  src?: string | null;
  size?: 'sm' | 'md' | 'lg';
}

export interface ModalProps {
  open: boolean;
  title?: string;
  onClose: () => void;
  children: ReactNode;
}

export interface SkeletonProps {
  /** Alto en píxeles o clase de Tailwind; placeholder mientras carga. */
  className?: string;
}

/* --------------------------- Formularios (Sofía) --------------------------- */

export interface InputTextProps {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string; // mensaje de validación debajo del campo
  /** Texto de ayuda permanente debajo del campo (p. ej. "Mínimo 6 caracteres"). */
  hint?: string;
  /** Tipo del input nativo. Por defecto `text`. */
  type?: 'text' | 'email' | 'tel' | 'date';
  required?: boolean;
}

export interface InputSelectProps {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  /** Opciones del desplegable, en el orden en que se muestran. */
  options: { value: string; label: string }[];
  /** Texto de la opción vacía inicial. */
  placeholder?: string;
  error?: string;
  required?: boolean;
}

export interface InputPasswordProps extends Omit<InputTextProps, never> {
  /** Si true, muestra el botón de ojo para ver/ocultar la contraseña. */
  toggleable?: boolean;
}

export interface AlertProps {
  tone: 'info' | 'success' | 'error';
  children: ReactNode;
  onDismiss?: () => void;
}

/* --------------------- Paginación y navegación (Juliana/Sofía) -------------- */

export interface PaginationProps {
  page: number;
  /** Total de registros y tamaño de página, para el texto «Mostrando X–Y de Z». */
  total?: number;
  limit?: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  /** Dentro de una tarjeta blanca: se ve igual en modo claro y oscuro. */
  onCard?: boolean;
}

export interface EmptyStateProps {
  title: string;
  description?: string;
  action?: ReactNode;
}

export interface NavbarProps {
  user: User;
  /** El Navbar no llama a useAuth: recibe el logout por props. */
  onLogout: () => void;
}

export interface UserMenuProps {
  user: User;
  onLogout: () => void;
}
