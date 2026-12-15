export function BackdropScene() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#F8F7FC] dark:bg-[#111322] transition-colors duration-300"
    >
      {/* Plane 1: Atmospheric pastel / midnight-lavender base gradient */}
      <div
        className="absolute inset-0 dark:hidden"
        style={{
          background:
            'linear-gradient(135deg, #F8F7FC 0%, #EDF3FA 38%, #F4ECF9 72%, #FCEEF6 100%)',
        }}
      />
      <div
        className="hidden dark:block absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, #111322 0%, #1B1E36 45%, #231D3A 78%, #111322 100%)',
        }}
      />

      {/* Plane 2: Giant geometric rings partially off-screen */}
      <div className="absolute -top-[28%] -left-[18%] h-[680px] w-[680px] rounded-full border border-[#83B9E0]/35 dark:border-[#83B9E0]/24" />
      <div className="absolute -bottom-[30%] -right-[16%] h-[740px] w-[740px] rounded-full border border-[#EBA8D1]/38 dark:border-[#D9C9F0]/22" />

      {/* Plane 3: Top-right large 3D Glacier-to-Sky Blue sphere partially off-screen */}
      <div
        className="absolute -top-[18%] right-[-14%] sm:right-[4%] lg:right-[8%] h-[460px] w-[460px] sm:h-[580px] sm:w-[580px] rounded-full opacity-90 dark:opacity-72"
        style={{
          background:
            'radial-gradient(circle at 32% 30%, #F8F7FC 0%, #B9DDF2 32%, #83B9E0 68%, #6B94BF 100%)',
          boxShadow:
            'inset -16px -18px 42px rgba(32, 33, 43, 0.08), 0 28px 90px rgba(131, 185, 224, 0.38)',
        }}
      />

      {/* Plane 4: Bottom-left large 3D Rose-to-Lavender sphere partially off-screen */}
      <div
        className="absolute -bottom-[18%] -left-[16%] sm:left-[2%] lg:left-[16%] h-[500px] w-[500px] sm:h-[640px] sm:w-[640px] rounded-full opacity-92 dark:opacity-70"
        style={{
          background:
            'radial-gradient(circle at 38% 28%, #F8F7FC 0%, #F2C6DE 30%, #EBA8D1 60%, #D9C9F0 92%)',
          boxShadow:
            'inset 14px 18px 44px rgba(255, 255, 255, 0.55), 0 0 110px rgba(235, 168, 209, 0.42)',
        }}
      />

      {/* Plane 5: Mid-right sculptural fluid lavender-sky ribbon/sphere behind central glass */}
      <div
        className="absolute top-[34%] -right-[10%] sm:right-[6%] lg:right-[2%] h-[270px] w-[270px] sm:h-[340px] sm:w-[340px] rounded-full opacity-88 dark:opacity-65"
        style={{
          background:
            'radial-gradient(circle at 30% 30%, #F8F7FC 0%, #D9C9F0 38%, #83B9E0 82%, #B9DDF2 100%)',
          boxShadow:
            'inset 10px 12px 30px rgba(255, 255, 255, 0.48), 0 24px 70px rgba(217, 201, 240, 0.45)',
        }}
      />

      {/* Plane 6: Soft fluid pastel ribbon curve bridging left-center */}
      <div
        className="hidden md:block absolute top-[22%] left-[8%] h-[240px] w-[380px] rounded-[999px] -rotate-12 opacity-70 dark:opacity-35 blur-2xl"
        style={{
          background:
            'linear-gradient(110deg, #B9DDF2 0%, #D9C9F0 50%, #F2C6DE 100%)',
        }}
      />
    </div>
  );
}
