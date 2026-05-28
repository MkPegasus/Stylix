export type HeaderProps = {
  title: string;
  subtitle: string;
  action?: {
    label: string;
    colour? : string
  };
};
export type OutletContextType = {
  setHeaderProps: (props: HeaderProps) => void;
};
