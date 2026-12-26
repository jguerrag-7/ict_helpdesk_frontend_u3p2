import type { HelpItem } from "@/ui/components/form-with-help";
import { RoleLabels } from "@/modules/auth/domain/role";

/** Qué puede hacer cada rol, según los permisos del servidor. */
export const ROLE_HELP: readonly HelpItem[] = [
  { title: RoleLabels.user, text: "Consulta las categorías activas." },
  { title: RoleLabels.technician, text: "Consulta todas las categorías, las crea y las edita." },
  {
    title: RoleLabels.supervisor,
    text: "Hace lo mismo que un técnico, además de eliminar categorías y administrar las cuentas.",
  },
];

/** Roles y requisitos de la contraseña inicial, para crear una cuenta. */
export const NEW_ACCOUNT_HELP: readonly HelpItem[] = [
  ...ROLE_HELP,
  {
    title: "Contraseña inicial",
    text: "Evita contraseñas comunes, solo números o parecidas a los datos de la cuenta.",
  },
];

/** Consejos para crear o editar una categoría. */
export const CATEGORY_HELP: readonly HelpItem[] = [
  { title: "Nombre", text: "Usa pocas palabras y que se entiendan a la primera, como «Impresoras». No se puede repetir." },
  { title: "Descripción", text: "Cuenta qué problemas incluye, para que cada persona sepa si es la que necesita." },
  { title: "Categoría inactiva", text: "Las cuentas con rol Usuario dejan de verla. Técnicos y supervisores la siguen viendo." },
];

/** Requisitos de la contraseña y efectos de cambiarla. */
export const PASSWORD_HELP: readonly HelpItem[] = [
  { title: "Longitud", text: "Debe tener al menos 10 caracteres." },
  { title: "Qué evitar", text: "Contraseñas comunes, solo números o parecidas a tu nombre, usuario o correo electrónico." },
  { title: "Al guardar", text: "Cerraremos tu sesión en todos tus dispositivos y volverás a iniciar sesión." },
];
