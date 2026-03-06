"use client";

import { useState } from "react";

import styles from "./carousel.module.css"; // custom CSS
import Link from "next/link";

export default function CarouselPage({
    data,
    item,
    pk,
    titleAttr,
    topicAttr,
    bodyAttr,
}) {
    const [currentIndex, setCurrentIndex] = useState(0);

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev === 0 ? data.length - 1 : prev - 1));
    };

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev === data.length - 1 ? 0 : prev + 1));
    };

    return (
        <div className={styles.carousel}>
            <button className={styles.navButton} onClick={prevSlide}>
                ‹
            </button>

            <div className={styles.slide}>
                {/* Action icons */}
                <div className={styles.actions}>
                    <div className={styles["icons"]}>
                        <Link
                            href={`/personal-details/${item}/edit?search=${data[currentIndex][pk]}`}
                        >
                            <i
                                className={`fas fa-edit ${styles.icon}`}
                                style={{ cursor: "pointer" }}
                            />
                        </Link>
                        <Link
                            href={`/personal-details/${item}/delete?search=${data[currentIndex][pk]}`}
                        >
                            <i
                                className={`fas fa-solid fa-trash ${styles.icon}`}
                                style={{ cursor: "pointer" }}
                            />
                        </Link>
                    </div>
                </div>
                <h2 className={styles.subject}>
                    {data[currentIndex][titleAttr]}
                </h2>
                <p className={styles.sender}>{data[currentIndex][topicAttr]}</p>
                <p className={styles.body}>
                    <span className={styles["password"]}>
                        {data[currentIndex][bodyAttr]}
                    </span>
                </p>
            </div>
            <button className={styles.navButton} onClick={nextSlide}>
                ›
            </button>
        </div>
    );
}
