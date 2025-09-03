import { NavbarProps } from "./Navbar.types";

export function Navbar(props: NavbarProps) {
  const{user} = props;

  return (
    <div>
      Navbar
      {user}
    </div>
  )
}
