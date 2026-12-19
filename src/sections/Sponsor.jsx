
export default function Sponsor() {
  return (
    <section
      id="sponsor"
      className="relative bg-[#080808] py-24 px-6 text-white"
    >
      <div className="max-w-5xl mx-auto text-center">

        {/* Label */}
        <div className="inline-flex items-center gap-2 px-4 py-2
          rounded-full border border-white/10
          bg-[#111111] text-gray-400 text-sm mb-7">
          <span>✦</span>
          Open Source
        </div>

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold mb-5 tracking-tight">
          Support My Journey
        </h2>

        <p className="text-gray-500 max-w-2xl mx-auto text-base
          md:text-lg leading-relaxed mb-12">
          I enjoy building projects, exploring new technologies,
          and contributing to open source. Your support motivates
          me to keep creating and sharing with the developer community.
        </p>

        {/* Sponsor Card */}
        <div className="max-w-2xl mx-auto p-6 md:p-9
          rounded-2xl border border-white/[0.08]
          bg-[#101010]">

          <div className="flex items-center justify-center gap-4 mb-7">
            <div className="w-12 h-12 rounded-xl bg-[#1b1b1b]
              border border-white/10 flex items-center justify-center
              text-2xl">
              ♡
            </div>

            <div className="text-left">
              <h3 className="text-white font-semibold text-lg">
                Sponsor me on GitHub
              </h3>
              <p className="text-gray-500 text-sm">
                Help me build more open-source projects
              </p>
            </div>
          </div>

          {/* GitHub Sponsor Embed */}
          <div className="flex justify-center">
            <iframe
              src="https://github.com/sponsors/lovishmenaria14-gif/card"
              title="Sponsor lovishmenaria14-gif"
              height="225"
              width="600"
              style={{
                border: 0,
                maxWidth: "100%",
                borderRadius: "12px",
              }}
            />
          </div>

          <div className="mt-7 pt-6 border-t border-white/[0.08]">
            <p className="text-gray-500 text-sm">
              Made with passion. Supported by the community.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
