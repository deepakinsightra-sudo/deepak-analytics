import cx from "classnames";

import CS from "metabase/css/core/index.css";
import { PLUGIN_LOGO_ICON_COMPONENTS } from "metabase/plugins";

interface LogoIconProps {
  width?: number;
  height?: number;
  dark?: boolean;
  fill?: string;
}

export const DefaultLogoIcon = ({
  dark,
  height = 32,
  width,
  fill = "currentcolor",
}: LogoIconProps) => {
  return (
    <svg
      className={cx(
        "Icon",
        { [CS.textMetabaseBrand]: !dark },
        { [CS.textWhite]: dark },
      )}
      viewBox="0 0 256 256"
      width={width}
      height={height}
      fill={fill}
      data-testid="main-logo"
    >
      {/* Deepak Jagalur "DJ" monogram */}
      <defs>
        <mask id="dj-logo-mask">
          <rect width="256" height="256" fill="white" />
          <g
            fill="none"
            stroke="black"
            strokeWidth={22}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M52 82H72A46 46 0 0 1 72 174H52Z" />
            <path d="M202 82V148A26 26 0 0 1 150 148" />
          </g>
        </mask>
      </defs>
      <rect
        width="256"
        height="256"
        rx="56"
        fill="currentColor"
        mask="url(#dj-logo-mask)"
      />
    </svg>
  );
};

export function LogoIcon(props: LogoIconProps) {
  const [Component = DefaultLogoIcon] = PLUGIN_LOGO_ICON_COMPONENTS;
  return <Component {...props} />;
}
