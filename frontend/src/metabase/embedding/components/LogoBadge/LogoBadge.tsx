import cx from "classnames";
import { t } from "ttag";

import { ExternalLink } from "metabase/common/components/ExternalLink";
import EmbedFrameS from "metabase/embedding/theme.module.css";

import LogoBadgeStyle from "./LogoBadge.module.css";
import MetabaseLogoWithText from "./metabase_logo_with_text.svg?component";

export const LogoBadge = ({ dark }: { dark: boolean }) => {
  return (
    <ExternalLink
      className={cx(EmbedFrameS.LogoBadge, LogoBadgeStyle.metabaseLink, {
        [LogoBadgeStyle.dark]: dark,
        [LogoBadgeStyle.light]: !dark,
      })}
      href="https://deepakjagalur.com"
      target="_blank"
    >
      <span>{t`Powered by`}</span>
      <MetabaseLogoWithText height={32} aria-label="Deepak Jagalur" />
    </ExternalLink>
  );
};
