import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import * as echarts from 'echarts/core';
import { BarChart, LineChart, PieChart } from 'echarts/charts';
import {
  GridComponent,
  MarkPointComponent,
  TooltipComponent,
} from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';
import type { EChartsCoreOption } from 'echarts/core';

echarts.use([
  BarChart,
  LineChart,
  PieChart,
  GridComponent,
  MarkPointComponent,
  TooltipComponent,
  CanvasRenderer,
]);

type EChartProps = {
  option: EChartsCoreOption;
  className?: string;
  style?: React.CSSProperties;
  ariaLabel?: string;
};

export const EChart: React.FC<EChartProps> = ({
  option,
  className,
  style,
  ariaLabel,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<echarts.ECharts | null>(null);
  const [isVisible, setIsVisible] = useState(
    () => typeof IntersectionObserver === 'undefined'
  );

  useEffect(() => {
    if (isVisible) return;
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35, rootMargin: '0px 0px -60px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !isVisible) return;

    const instance = echarts.init(el, undefined, { renderer: 'canvas' });
    chartRef.current = instance;

    // Wait one animation frame so layout is painted and ECharts plays the full entrance animation smoothly
    const rafId = window.requestAnimationFrame(() => {
      if (!instance.isDisposed()) {
        instance.setOption(option, { notMerge: true });
      }
    });

    const resizeObserver = new ResizeObserver(() => {
      if (!instance.isDisposed()) {
        instance.resize();
      }
    });
    resizeObserver.observe(el);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      instance.dispose();
      chartRef.current = null;
    };
  }, [isVisible, option]);

  return (
    <motion.div
      ref={containerRef}
      role="img"
      aria-label={ariaLabel}
      className={className}
      style={style}
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={
        isVisible
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: 20, scale: 0.96 }
      }
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    />
  );
};
