'use client';

import {
  BookOpenIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  CircleHelpIcon,
  LifeBuoyIcon,
  MessageCircleIcon,
} from 'lucide-react';
import { LandingNavigationDisclosure } from './landing-navigation-disclosure';

import { withLocalePath } from '@/i18n/routing';
import type { Dictionary } from '@/i18n/messages';
import type { Locale } from '@/i18n/config';
import type { GuideGroupId, UserGuideMenuGroup } from '@/lib/user-guides';
import styles from './landing-docs-navigation.module.css';
import landingStyles from './landing-page.module.css';

const groupIcons = {
  'getting-started': BookOpenIcon,
  market: CircleHelpIcon,
  ai: MessageCircleIcon,
  troubleshooting: LifeBuoyIcon,
} satisfies Record<GuideGroupId, typeof BookOpenIcon>;

export function LandingDocsNavigation({
  dictionary,
  guideGroups,
  locale,
  currentPath,
  compact = false,
}: {
  dictionary: Dictionary;
  guideGroups: UserGuideMenuGroup[];
  locale: Locale;
  currentPath?: string;
  compact?: boolean;
}) {
  const t = dictionary.landing;
  const copy = t.documentation;
  const documentationHref = withLocalePath('/docs', locale);

  return (
    <LandingNavigationDisclosure
      openOnHover={!compact}
      className={compact ? styles.compact : undefined}
      data-docs-navigation
    >
      <summary
        className={`${compact ? landingStyles.headerMenuItem : landingStyles.headerNavItem} ${styles.docsTrigger}`}
      >
        {t.nav.docs}
        <ChevronDownIcon aria-hidden="true" className={styles.chevron} />
      </summary>
      <div
        className={styles.docsPanel}
        role="region"
        aria-label={copy.contentsLabel}
        data-docs-menu-panel
      >
        <a
          href={documentationHref}
          className={styles.docsLink}
          aria-current={currentPath === documentationHref ? 'page' : undefined}
        >
          {copy.pageTitle}
          <ChevronRightIcon aria-hidden="true" className={styles.linkIcon} />
        </a>
        {guideGroups.some((group) => group.articles.length > 0) ? (
          <div className={styles.docsGroups}>
            {guideGroups.map((group) => {
              if (group.articles.length === 0) return null;
              const GroupIcon = groupIcons[group.id];

              return (
                <section key={group.id} className={styles.docsGroup}>
                  <h2 className={styles.docsGroupTitle}>
                    <GroupIcon
                      aria-hidden="true"
                      className={styles.groupIcon}
                    />
                    <span>{copy.groups[group.id]}</span>
                  </h2>
                  <ul className={styles.docsLinks}>
                    {group.articles.map((article) => {
                      const href = withLocalePath(
                        `/docs/${article.articleId}`,
                        locale,
                      );

                      return (
                        <li key={article.articleId}>
                          <a
                            href={href}
                            className={styles.docsLink}
                            aria-current={
                              currentPath === href ? 'page' : undefined
                            }
                          >
                            <span>{article.title}</span>
                            <ChevronRightIcon
                              aria-hidden="true"
                              className={styles.linkIcon}
                            />
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              );
            })}
          </div>
        ) : (
          <p className={styles.docsEmpty}>{copy.emptyMessage}</p>
        )}
      </div>
    </LandingNavigationDisclosure>
  );
}
