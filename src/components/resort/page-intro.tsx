type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <header className="page-intro site-container">
      <p className="type-eyebrow">{eyebrow}</p>
      <h1 className="page-intro__title">{title}</h1>
      <p className="type-lead page-intro__description">{description}</p>
    </header>
  );
}
