import styles from "../style";
import GetStarted from "./GetStarted";
import LottieAnimation from "./LottieAnimation";

const Hero = () => {
  return (
    <section
      id="home"
      className={`flex flex-col md:flex-row ${styles.paddingY} pt-[120px] md:pt-[160px]`}
    >
      <div
        className={`flex-1 ${styles.flexStart} flex-col px-6 sm:px-16 xl:px-0`}
      >
        <div className="flex w-full flex-row items-center justify-between">
          <h1 className="flex-1 font-poppins text-[48px] font-semibold leading-[68px] text-lightText dark:text-white ss:text-[68px] ss:leading-[92px]">
            Smart Software <br className="hidden sm:block" />{" "}
            <span className="text-gradient">&amp; AI Agents</span>{" "}
            <span className="block mt-2 text-[38px] ss:text-[54px] leading-[52px] ss:leading-[72px]">
              Built for Your Business in Sri Lanka.
            </span>
          </h1>
          <div className="mr-0 hidden ss:flex md:mr-4">
            <GetStarted />
          </div>
        </div>

        <p className={`${styles.paragraph} mt-6 max-w-[520px] text-lightDimText dark:text-dimWhite text-[16px] md:text-[18px] leading-relaxed`}>
          We build custom software, web applications, and intelligent AI digital staff that save time, reduce operational mistakes, and accelerate your business growth.
        </p>
      </div>

      <div
        className={`flex flex-1 ${styles.flexCenter} relative my-10 md:my-0`}
      >
        <LottieAnimation
          url="/lottie-hero.json"
          className="relative z-[5] w-full h-full max-w-[520px]"
        />

        {/* gradient start */}
        <div className="pink__gradient absolute top-0 z-[0] h-[35%] w-[40%]" />
        <div className="white__gradient absolute bottom-40 z-[1] h-[80%] w-[80%] rounded-full" />
        <div className="blue__gradient absolute bottom-20 right-20 z-[0] h-[50%] w-[50%]" />
        {/* gradient end */}
      </div>

      <div className={`ss:hidden ${styles.flexCenter}`}>
        <GetStarted />
      </div>
    </section>
  );
};

export default Hero;
