import FooterNav from "./footerNav";

export default function Footer() {
  return (
    <footer className="flex items-center p-6 bg-[#F0F0F0] shadow-[0_-2px_3px_0px_rgba(0,0,0,0.1)]">
      <p className="flex-1">&copy; 2026 Welcome App. All rights reserve</p>
      <FooterNav />
    </footer>
  );
}
