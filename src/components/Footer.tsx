const Footer = () => {
  return (
    <footer className="bg-primary text-center py-8 px-4">
      <p className="font-handwrite text-xl md:text-2xl text-primary-foreground">
        © 2025 Pack'O'Bite – Made with ❤️ for friends
      </p>
      
      {/* Fun decorative elements */}
      <div className="flex justify-center gap-4 mt-4 text-2xl">
        <span className="float-snack">🍟</span>
        <span className="float-snack" style={{ animationDelay: '1s' }}>❤️</span>
        <span className="float-snack" style={{ animationDelay: '2s' }}>🎉</span>
      </div>
    </footer>
  );
};

export default Footer;