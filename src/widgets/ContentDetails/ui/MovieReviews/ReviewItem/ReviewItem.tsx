import { useState } from "react";
import type { ContentReviewDto } from "@/entities";
import { AppImage, formatDate } from "@/shared";
import styles from "./ReviewItem.module.scss";
import clsx from "clsx";

type Props = {
  review: ContentReviewDto;
};

export const ReviewItem = ({ review }: Props) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { author, author_details, content, created_at } = review;
  const avatarPath = author_details.avatar_path;

  // Проверяем, является ли аватар внешней ссылкой
  const isExternalAvatar = avatarPath?.startsWith("/http") ?? false;
  // Убираем первый слеш у внешней ссылки
  const avatarSrc = isExternalAvatar ? avatarPath?.slice(1) : null;
  // Для TMDB передаём только путь к изображению
  const avatarImagePath = avatarPath && !isExternalAvatar ? avatarPath : null;

  const hasLongContent = content.length > 500;

  return (
    <article className={styles.review}>
      <div className={styles.author}>
        {avatarPath ? (
          <AppImage
            alt="Avatar"
            size="w185"
            src={avatarSrc}
            imagePath={avatarImagePath}
            className={styles.avatar}
          />
        ) : (
          <div className={styles.avatarPlaceholder}>
            {author.charAt(0).toUpperCase()}
          </div>
        )}

        <div className={styles.authorInfo}>
          <span className={styles.authorName}>{author}</span>
          <time className={styles.date} dateTime={created_at}>
            {formatDate(created_at)}
          </time>
        </div>

        {author_details.rating !== null && (
          <span className={styles.rating}>★ {author_details.rating}/10</span>
        )}
      </div>

      <p
        className={clsx(styles.content, {
          [styles.collapsed]: !isExpanded && hasLongContent,
        })}
      >
        {content}
      </p>

      {hasLongContent && (
        <button
          type="button"
          className={styles.expandButton}
          onClick={() => setIsExpanded((previous) => !previous)}
        >
          {isExpanded ? "Свернуть" : "Читать полностью"}
        </button>
      )}
    </article>
  );
};
