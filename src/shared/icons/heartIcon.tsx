import { Heart } from "lucide-react";
import type { ComponentProps } from "react";

type HeartIconProps = ComponentProps<typeof Heart>;

export const HeartIcon = (props: HeartIconProps) => {
  return <Heart {...props} />;
};
