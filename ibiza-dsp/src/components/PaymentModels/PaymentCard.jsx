// src/components/PaymentModels/PaymentCard.jsx
import { motion } from "framer-motion";
import { useI18n } from "../../i18n/I18nProvider";
import { PaymentNumberShapeBg } from "./PaymentNumberShapeBg.jsx";

const TOTAL_CARDS = 5; // у нас 5 карточек в ряду

export function PaymentCard({ index, data }) {
  const { t } = useI18n();

  const title = t(data.titleKey);
  const highlight = t(data.highlightKey);

  return (
    <motion.div
      className="payments__card"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.6,
        ease: "easeOut",
        delay: index * 0.12,
      }}
    >
      <div className="payments__card-body">
        {/* верхний шейп с номером */}
        <div className="payments__card-number-wrap">
          <PaymentNumberShapeBg index={index} totalCards={TOTAL_CARDS} />
          <span className="payments__card-number">{data.id}</span>
        </div>

        {/* текст снизу */}
        <div className="payments__card-text">
          <span className="payments__card-title">{title}</span>
          <span className="payments__card-highlight">{highlight}</span>
        </div>
      </div>
    </motion.div>
  );
}
