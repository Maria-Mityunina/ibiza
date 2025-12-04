// src/components/PaymentModels/PaymentModelsSection.jsx
import { useRef, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
} from "framer-motion";
import { PAYMENT_CARDS } from "./paymentModelsConfig";
import { PaymentCard } from "./PaymentCard";
import { useI18n } from "../../i18n/I18nProvider";
import "./PaymentModels.css";

export function PaymentModelsSection() {
  const { t } = useI18n();
  const sectionRef = useRef(null);

  // прогресс скролла по секции (0..1)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // masterProgress — идёт только ВПЕРЁД, назад не откручивается
  const masterProgress = useMotionValue(0);

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      const current = masterProgress.get();
      if (v > current) {
        masterProgress.set(v);
      }
    });
    return () => unsub();
  }, [scrollYProgress, masterProgress]);

  // лёгкий общий сдвиг фона карт
  const globalShiftX = useTransform(masterProgress, [0, 1], [0, -60]);

  // *** ВАЖНО: появление контента вяжем к masterProgress,
  // который не идёт назад. После 0.3 opacity = 1 навсегда. ***
  const contentOpacity = useTransform(masterProgress, [0.1, 0.3], [0, 1]);

  // размытие остального сайта можно оставить завязанным на обычный scroll,
  // чтобы blur пропадал, когда блок ушёл
  const overlayOpacity = useTransform(
    scrollYProgress,
    [0.2, 0.3, 0.7, 0.8],
    [0, 1, 1, 0]
  );

  return (
    <section ref={sectionRef} className="payments">
      {/* blur поверх остальной страницы */}
      <motion.div
        className="payments__overlay"
        style={{ opacity: overlayOpacity }}
      />

      {/* фиксированный слой с карточками */}
      <motion.div
        className="payments__fixed"
        style={{ opacity: contentOpacity }}
      >
        <div className="payments__header">
          <h2 className="payments__title">{t("payments.title")}</h2>
        </div>

        <div className="payments__cards">
          {PAYMENT_CARDS.map((card, index) => (
            <PaymentCard
              key={card.id}
              index={index}
              data={card}
              globalShiftX={globalShiftX}
              masterProgress={masterProgress}
              totalCards={PAYMENT_CARDS.length}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
