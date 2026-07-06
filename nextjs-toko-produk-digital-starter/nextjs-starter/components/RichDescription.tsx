import React from "react";

interface RichDescriptionProps {
  content: string;
  productName?: string;
}

interface Block {
  type: "heading" | "bullet-group" | "cta" | "empty" | "paragraph";
  lines: string[];
}

export default function RichDescription({ content, productName }: RichDescriptionProps) {
  if (!content) return null;

  const lines = content.split(/\r?\n/);
  const blocks: Block[] = [];
  let currentBulletGroup: string[] = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();

    // Check if it's a bullet
    if (line.startsWith("- ")) {
      currentBulletGroup.push(line);
      continue;
    }

    // Flush active bullet group
    if (currentBulletGroup.length > 0) {
      blocks.push({ type: "bullet-group", lines: currentBulletGroup });
      currentBulletGroup = [];
    }

    if (line === "") {
      blocks.push({ type: "empty", lines: [rawLine] });
      continue;
    }

    // HEADING check: ends with ":" AND length < 60 AND not starting with "-"
    const isHeading = line.endsWith(":") && line.length < 60;
    if (isHeading) {
      blocks.push({ type: "heading", lines: [line] });
      continue;
    }

    // CTA check: contains keywords, ALL CAPS, or ends with "!" AND length < 80
    const isAllCaps = line === line.toUpperCase() && /[A-Z]/.test(line);
    const isCta = (
      line.includes("Jangan Lewatkan") ||
      line.includes("Kesempatan Emas") ||
      isAllCaps ||
      line.endsWith("!")
    ) && line.length < 80;

    if (isCta) {
      blocks.push({ type: "cta", lines: [line] });
      continue;
    }

    // PARAGRAPH
    blocks.push({ type: "paragraph", lines: [line] });
  }

  // Flush trailing bullet group
  if (currentBulletGroup.length > 0) {
    blocks.push({ type: "bullet-group", lines: currentBulletGroup });
  }

  return (
    <section className="mt-2">
      {/* Section header */}
      <div className="border-t border-outline-variant/30 pt-10 mb-8">
        <h2 className="font-headline-md text-headline-md text-on-surface">
          Deskripsi Produk
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant mt-1">
          Informasi lengkap tentang {productName}
        </p>
      </div>

      {/* Rendered content */}
      <div className="prose-custom">
        {blocks.map((block, idx) => {
          switch (block.type) {
            case "heading": {
              const line = block.lines[0];
              return (
                <h3
                  key={idx}
                  className="font-headline-sm text-headline-sm text-on-surface mt-8 mb-3 flex items-center gap-2"
                >
                  <span className="w-1 h-6 bg-secondary rounded-full flex-shrink-0" />
                  {line.replace(/:$/, "")}
                </h3>
              );
            }
            case "bullet-group": {
              return (
                <div key={idx} className="space-y-2 mb-4 ml-2">
                  {block.lines.map((bullet, i) => {
                    const cleanBullet = bullet.replace(/^- /, "");
                    const colonIdx = cleanBullet.indexOf(":");
                    const hasColon = colonIdx !== -1 && colonIdx > 0;
                    
                    const boldPart = hasColon ? cleanBullet.slice(0, colonIdx) : "";
                    const restPart = hasColon ? cleanBullet.slice(colonIdx + 1) : cleanBullet;

                    return (
                      <div key={i} className="flex items-start gap-3">
                        <span
                          className="material-symbols-outlined text-secondary text-[18px] mt-0.5 flex-shrink-0"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          check_circle
                        </span>
                        <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                          {hasColon ? (
                            <>
                              <span className="font-semibold text-on-surface">
                                {boldPart}:
                              </span>
                              {restPart}
                            </>
                          ) : (
                            cleanBullet
                          )}
                        </p>
                      </div>
                    );
                  })}
                </div>
              );
            }
            case "cta": {
              const line = block.lines[0];
              return (
                <div
                  key={idx}
                  className="bg-secondary-fixed/30 border border-secondary/20 rounded-xl p-5 my-6"
                >
                  <p className="font-headline-sm text-headline-sm text-secondary leading-snug">
                    {line}
                  </p>
                </div>
              );
            }
            case "empty": {
              return <div key={idx} className="mb-2" />;
            }
            case "paragraph": {
              const line = block.lines[0];
              return (
                <p
                  key={idx}
                  className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed mb-4"
                >
                  {line}
                </p>
              );
            }
            default:
              return null;
          }
        })}
      </div>
    </section>
  );
}
