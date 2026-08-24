import { motion } from "motion/react";
import { useEffect, useMemo } from "react";
import useSfx from "../hooks/useSfx";

const random = (min: number, max: number) => Math.random() * (max - min) + min;

const PARTICLE_COUNT = 7;

interface Props {
  win : boolean;
}

const Bubble = ({win} : Props) => {
  const { play } = useSfx();
  const delay = useMemo(() => random(0.1, 0.8), []);

  useEffect(() => {
    const to = setTimeout(() => {
      win && play("bubble");
    }, delay * 1000);
    return () => clearTimeout(to);
  }, [win]);

  const particles = useMemo(
    () =>
      Array.from({ length: PARTICLE_COUNT }, (_, index) => {
        const angle = (360 / PARTICLE_COUNT) * index;
        const distance = random(18, 30);
        const size = random(2, 4);

        return {
          angle,
          distance,
          size,
        };
      }),
    [],
  );

  return (
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
      {!win ? (
        <div className="h-5 w-5 rounded-full bg-red-400" />
      ) : (
        <motion.div
          initial="initial"
          animate="explode"
          variants={{
            initial: {
              scale: 1,
              opacity: 1,
            },

            explode: {
              scale: [1, 0.92, 1.35, 1.7],
              opacity: [1, 1, 0.75, 0],
              transition: {
                duration: 0.65,
                delay,
                times: [0, 0.12, 0.45, 1],
                ease: [0.22, 1, 0.36, 1],
              },
            },
          }}
          className="relative h-5 w-5"
        >
          {/* Core */}
          <motion.div
            className="absolute inset-0 rounded-full bg-red-400"
            initial={{ scale: 1, opacity: 1 }}
            animate={{
              scale: [1, 1.25, 1.8],
              opacity: [1, 0.9, 0],
            }}
            transition={{
              duration: 0.6,
              delay,
              times: [0, 0.35, 1],
              ease: "easeOut",
            }}
          />

          {/* Shockwave */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-red-300"
            initial={{
              scale: 0.8,
              opacity: 0.9,
            }}
            animate={{
              scale: 2.4,
              opacity: 0,
            }}
            transition={{
              duration: 0.55,
              delay: delay + 0.03,
              ease: [0.16, 1, 0.3, 1],
            }}
          />

          {/* Particles */}
          {particles.map((particle, index) => {
            const radians = (particle.angle * Math.PI) / 180;

            const x = Math.cos(radians) * particle.distance;
            const y = Math.sin(radians) * particle.distance;

            return (
              <motion.span
                key={index}
                className="absolute left-1/2 top-1/2 rounded-full bg-red-300"
                style={{
                  width: particle.size,
                  height: particle.size,
                  marginLeft: -particle.size / 2,
                  marginTop: -particle.size / 2,
                }}
                initial={{
                  x: 0,
                  y: 0,
                  scale: 1,
                  opacity: 1,
                }}
                animate={{
                  x,
                  y,
                  scale: [1, 1.15, 0],
                  opacity: [1, 1, 0],
                }}
                transition={{
                  duration: 0.5,
                  delay: delay + random(0, 0.08),
                  ease: [0.2, 0.8, 0.3, 1],
                }}
              />
            );
          })}
        </motion.div>
      )}
    </div>
  );
};

export default Bubble;
