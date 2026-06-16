import TextRevealEffect from "./components/TextRevealEffect";

export default function Home() {
  const Text = `Sometimes The Smallest Step In The Right Direction Ends Up Being The Biggest Step Of Your Life.`;

  return (
    <>
      <TextRevealEffect text={Text} py={`95vh`} />
      <div className="fixed inset-0 -z-10 bg-grid opacity-80 "></div>
    </>
  );
}
