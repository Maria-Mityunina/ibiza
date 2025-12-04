import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import "./PlacementSection.css";

import { useI18n } from "../../i18n/I18nProvider";

import phoneMain from "../../assets/phone.webp";
import phoneTeasers from "../../assets/teasers.webp";
import phonePopup from "../../assets/popup.webp";
import phoneInstall from "../../assets/install.webp";
import phoneRecommend from "../../assets/recommend.webp";
import phoneSearch from "../../assets/search.webp";

// конфиг без текстов, только ключи и картинки
const PLACEMENTS_CONFIG = [
  {
    id: "main",
    titleKey: "placement_main_title",
    descrKey: "placement_main_descr",
    ctr: "1%",
    cri: "1.5%",
    image: phoneMain,
  },
  {
    id: "teasers",
    titleKey: "placement_teasers_title",
    descrKey: "placement_teasers_descr",
    ctr: "3%",
    cri: "1%",
    image: phoneTeasers,
  },
  {
    id: "popup",
    titleKey: "placement_popup_title",
    descrKey: "placement_popup_descr",
    ctr: "3%",
    cri: "0.7%",
    image: phonePopup,
  },
  {
    id: "install",
    titleKey: "placement_install_title",
    descrKey: "placement_install_descr",
    ctr: "0.5%",
    cri: "1.15%",
    image: phoneInstall,
  },
  {
    id: "recommend",
    titleKey: "placement_recommend_title",
    descrKey: "placement_recommend_descr",
    ctr: "0.8%",
    cri: "1%",
    image: phoneRecommend,
  },
  {
    id: "search",
    titleKey: "placement_search_title",
    descrKey: "placement_search_descr",
    ctr: "0.7%",
    cri: "1%",
    image: phoneSearch,
  },
];

export default function PlacementSection() {
  const sectionRef = useRef(null);
  const { t } = useI18n();

  // заполняем тексты из i18n
  const placements = PLACEMENTS_CONFIG.map((item) => ({
    ...item,
    label: t(item.titleKey),
    description: t(item.descrKey),
    ctrLabel: "CTR - ",
    criLabel: "CRI - ",
  }));

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const localProgress = useTransform(scrollYProgress, [0.15, 0.85], [0, 1], {
    clamp: true,
  });

  const [stepIndex, setStepIndex] = useState(0);
  const totalSteps = placements.length; // сейчас 6

  useMotionValueEvent(localProgress, "change", (v) => {
    if (totalSteps === 0) return;

    // делим прогресс на totalSteps равных частей: 0..1/6 -> 0, 1/6..2/6 -> 1, ... 5/6..1 -> 5
    const rawStep = Math.min(totalSteps - 1, Math.floor(v * totalSteps));

    if (rawStep !== stepIndex) setStepIndex(rawStep);
  });

  // текущий центр
  const centerIndex = stepIndex;
  // соседи по кругу
  const leftIndex = (centerIndex - 1 + totalSteps) % totalSteps;
  const rightIndex = (centerIndex + 1) % totalSteps;

  const slide = placements[centerIndex];

  // боковые шириной ~240 при базовых 415
  const SIDE_SCALE = 240 / 415;
  const SIDE_X = 890; // разлёт по X
  const SIDE_Y = 295; // опускание боковых вниз
  const SIDE_OPACITY = 0.23;

  return (
    <section ref={sectionRef} className="placement">
      <div className="placement__sticky">
        <div className="placement__inner container">
          <div className="placement__head">
            <p className="placement__eyebrow">{t("placement_eyebrow")}</p>
          </div>

          <div className="placement__layout">
            {/* CTR слева */}
            <div className="placement__metric placement__metric--left">
              <span className="placement__metric-label">{slide.ctrLabel}</span>
              <span className="placement__metric-value">{slide.ctr}</span>
            </div>

            {/* центр: подпись формата */}
            <div className="placement__center">
              <motion.div
                key={slide.id + "-text"}
                className="placement__text"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <p className="placement__format">{slide.label}</p>
                <p className="placement__descr">{slide.description}</p>
              </motion.div>

              {/* заглушка по высоте под телефоны */}
              <div className="placement__visual" />
            </div>

            {/* CRI справа */}
            <div className="placement__metric placement__metric--right">
              <span className="placement__metric-label">{slide.criLabel}</span>
              <span className="placement__metric-value">{slide.cri}</span>
            </div>

            {/* телефоны — слой на всю ширину layout, обрезаем по высоте контейнером */}
            <div className="placement__phones">
              {placements.map((item, index) => {
                let x = 0;
                let y = 0;
                let scale = 1;
                let opacity = 1;
                let rotate = 0;
                let zIndex = 1;

                if (index === centerIndex) {
                  // центральный
                  x = 0;
                  y = -20; // чуть выше
                  scale = 1;
                  rotate = 0;
                  opacity = 1;
                  zIndex = 3;
                } else if (index === leftIndex) {
                  // левый сосед
                  x = -SIDE_X;
                  y = SIDE_Y;
                  scale = SIDE_SCALE;
                  rotate = -16;
                  opacity = SIDE_OPACITY;
                  zIndex = 2;
                } else if (index === rightIndex) {
                  // правый сосед
                  x = SIDE_X;
                  y = SIDE_Y;
                  scale = SIDE_SCALE;
                  rotate = 16;
                  opacity = SIDE_OPACITY;
                  zIndex = 2;
                } else {
                  // остальные — скрыты
                  x = 0;
                  y = 0;
                  scale = 0.8;
                  rotate = 0;
                  opacity = 0;
                  zIndex = 1;
                }

                return (
                  <motion.div
                    key={item.id}
                    className="placement__phone-frame"
                    style={{ zIndex }}
                    initial={false}
                    animate={{ x, y, scale, opacity, rotate }}
                    transition={{
                      type: "spring",
                      stiffness: 140,
                      damping: 18,
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.label}
                      className="placement__phone-img"
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
