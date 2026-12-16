import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@components/ui/accordion";

interface FAQAccordionItemProps {
  value: string;
  title: string;
  children: React.ReactNode;
}

export default function FAQAccordionItem({
  value,
  title,
  children,
}: FAQAccordionItemProps): React.JSX.Element {
  return (
    <AccordionItem value={value}>
      <AccordionTrigger>{title}</AccordionTrigger>
      <AccordionContent>{children}</AccordionContent>
    </AccordionItem>
  );
}
