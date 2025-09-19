import React, { memo } from "react";
import type { CardProps } from "../types/card";
import { CardType } from "../enums/card";

const CardHeader = ({
  title,
  id,
}: Pick<CardProps, "title"> & { id: string }) => (
  <header className="flex items-center">
    <h3 id={id} className="text-lg font-semibold text-gray-900">
      {title}
    </h3>
  </header>
);

const CardFooter = ({ children }: { children: React.ReactNode }) => (
  <footer className="text-sm text-gray-600">{children}</footer>
);

const CardTags = ({ tags }: Pick<CardProps, "tags">) => (
  <div className="flex flex-wrap gap-2" role="list" aria-label="Tags">
    {tags?.map((tag, idx) => (
      <span
        key={idx}
        className="px-2 py-1 bg-gray-200 text-gray-700 text-xs rounded-full"
        role="listitem"
        aria-label={`Tag: ${tag}`}
      >
        {tag}
      </span>
    ))}
  </div>
);
const CardImage = ({
  image,
  title,
  summary,
}: Pick<
  Extract<CardProps, { type: CardType.PRODUCT }>,
  "image" | "title" | "summary"
>) => {
  if (!image)
    return (
      <img
        src="https://placehold.co/600x400?text=Unavalibale+Image&font=roboto"
        alt="Image unavailable"
        className="w-full h-48 object-cover"
        loading="lazy"
      />
    );

  return (
    <img
      src={image}
      alt={`Product image for ${title}. ${summary}`}
      className="w-full h-48 object-cover"
      loading="lazy"
      onError={(e) => {
        e.currentTarget.src = `https://placehold.co/600x400?text=Placeholder+Image&font=roboto`;
        e.currentTarget.alt = `Image unavailable for ${title}`;
      }}
    />
  );
};

const Card: React.FC<CardProps & React.HTMLAttributes<HTMLDivElement>> = (
  props
) => {
  const renderForumCard = ({
    username,
    source,
    title,
    tags,
    content,
  }: Extract<CardProps, { type: CardType.FORUM }>) => (
    <article
      className="flex flex-col gap-2 bg-white rounded-lg shadow-md p-4 min-h-[400px] overflow-hidden"
      role="article"
      aria-labelledby={`forum-title-${title
        .replace(/\s+/g, "-")
        .toLowerCase()}`}
      tabIndex={0}
      {...props}
    >
      {props.type}
      <CardHeader
        title={title}
        id={`forum-title-${title.replace(/\s+/g, "-").toLowerCase()}`}
      />
      <CardTags tags={tags} />

      <div
        className="flex-1 text-gray-700 leading-relaxed text-pretty"
        role="main"
        aria-label="Forum post content"
      >
        {content}
      </div>
      <CardFooter>
        <span aria-label={`Posted by ${username} on ${source}`}>
          by {username} • {source}
        </span>
      </CardFooter>
    </article>
  );

  const renderProductCard = ({
    title,
    summary,
    image,
    tags,
  }: Extract<CardProps, { type: CardType.PRODUCT }>) => (
    <article
      className=" bg-white rounded-lg shadow-md min-h-[400px] overflow-hidden"
      role="article"
      aria-labelledby={`product-title-${title
        .replace(/\s+/g, "-")
        .toLowerCase()}`}
      tabIndex={0}
      {...props}
    >
      {props.type}
      <CardImage image={image} title={title} summary={summary} />
      <div className="flex flex-col gap-2 p-4">
        <CardHeader
          title={title}
          id={`product-title-${title.replace(/\s+/g, "-").toLowerCase()}`}
        />

        <CardTags tags={tags} />
        <p className="text-gray-700 leading-relaxed text-pretty" role="main">
          {summary}
        </p>
      </div>
    </article>
  );

  const renderResearchCard = ({
    title,
    source,
    snippet,
    tags,
  }: Extract<CardProps, { type: CardType.RESEARCH }>) => (
    <article
      className="flex flex-col gap-2 bg-white rounded-lg min-h-[400px] overflow-hidden shadow-md p-4 "
      role="article"
      aria-labelledby={`research-title-${title
        .replace(/\s+/g, "-")
        .toLowerCase()}`}
      tabIndex={0}
      {...props}
    >
      {props.type}
      <CardHeader
        title={title}
        id={`research-title-${title.replace(/\s+/g, "-").toLowerCase()}`}
      />
      <CardTags tags={tags} />
      <div className="flex-1">
        <blockquote
          className="text-gray-700 italic  border-gray-300 pl-4"
          role="blockquote"
          aria-label="Research snippet"
        >
          "{snippet}"
        </blockquote>
      </div>
      <CardFooter>
        <p className="text-sm text-gray-600">
          <span aria-label={`Research source: ${source}`}>
            Source: {source}
          </span>
        </p>
      </CardFooter>
    </article>
  );

  switch (props.type) {
    case CardType.FORUM:
      return renderForumCard(props);
    case CardType.PRODUCT:
      return renderProductCard(props);
    case CardType.RESEARCH:
      return renderResearchCard(props);
    default:
      return null;
  }
};

export default memo(Card);
