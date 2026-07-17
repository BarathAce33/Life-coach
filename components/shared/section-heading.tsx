import { SectionTag } from "./section-tag";

interface Props {
  tag: string;
  title: string;
  center?: boolean;
  className?: string;
}

export function SectionHeading({ tag, title, center = false, className = "" }: Props) {
  return (
    <div className={`max-w-[650px] mb-20 ${center ? "text-center mx-auto" : ""} ${className}`}>
      <SectionTag>{tag}</SectionTag>
      <h2 className="font-heading font-semibold text-[clamp(2rem,3.5vw,3rem)] leading-[1.15] text-charcoal">
        {title}
      </h2>
    </div>
  );
}
