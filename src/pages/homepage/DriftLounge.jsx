
import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLeaf,
  faWater,
  faWind,
  faFire,
  faCrow,
  faMugHot
} from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router";
import { Helmet } from "react-helmet-async";

import styles from "../../styles/DriftLounge.module.css";
import IncomingTransmission from "../../components/IncomingTransmission.jsx";

// Local videos are ignored by Git. Hosted files use the same folder layout.
const localVideos = import.meta.glob("../../assets/videos/*/*.mp4", {
  eager: true,
  query: "?url",
  import: "default",
});
const videoBase = import.meta.env.VITE_VIDEO_BASE_URL?.trim().replace(/\/+$/, "");

function videoUrl(path) {
  return videoBase
    ? `${videoBase}/${path}`
    : localVideos[`../../assets/videos/${path}`] ?? null;
}

const collections = {
  QuietCartoons: {
    label: "Quiet Cartoons",
    description: "Gentle animated stories for slower moments.",
    videos: [{
        id: "cosmicCartoons",
        name: "Cosmic Cartoons",
        icon: faCrow,
        src: videoUrl("solayulm-media/solayulm-universe/cosmic_Creatures.mp4"),
        description: "A quiet journey through the trees.",
      },
      {
        id: "TeaCup",
        name: "TeaCup World",
        icon: faMugHot,
        src: videoUrl("solayulm-media/solayulm-universe/Teaworld_Full.mp4"),
        description: "Drift beneath the surface.",
      },
      // {
      //   id: "wind",
      //   name: "wind",
      //   icon: faWind,
      //   src: "/videos/hailuolabs-_test_video.mp4",
      //   description: "Find a little space among the mountains.",
      // },
      // {
      //   id: "sunset",
      //   name: "sunset",
      //   icon: faFire,
      //   src: "/videos/Yulm_podcast.mp4",
      //   description: "Settle into a quieter moment.",
      // },
    ],
  },
  // OtherWorlds: {
  //   label: "Other Worlds",
  //   description: "Take a quiet visual journey through places beyond the everyday.",
  //   videos: [
  //     {
  //       id: "forest",
  //       name: "Forest",
  //       icon: faLeaf,
  //       src: "/videos/gemini_sol_docu.mp4",
  //       description: "A quiet journey through the trees.",
  //     },
  //     {
  //       id: "ocean",
  //       name: "Ocean",
  //       icon: faWater,
  //       src: "/videos/hailuolabs-_test_video.mp4",
  //       description: "Drift beneath the surface.",
  //     },
  //     {
  //       id: "mountain",
  //       name: "Mountain",
  //       icon: faWind,
  //       src: "/videos/openart_test_video.mp4",
  //       description: "Find a little space among the mountains.",
  //     },
  //     {
  //       id: "fireplace",
  //       name: "Fireplace",
  //       icon: faFire,
  //       src: "/videos/Yulm_podcast.mp4",
  //       description: "Settle into a quieter moment.",
  //     },
  //   ],
  // },
  // LittleMoments: {
  //   label: "Little Moments",
  //   description: "Small, peaceful scenes to pause with.",
  //   videos: [{
  //       id: "talking",
  //       name: "talking",
  //       icon: faLeaf,
  //       src: "/videos/gemini_sol_docu.mp4",
  //       description: "A quiet journey through the trees.",
  //     },
  //     {
  //       id: "earth",
  //       name: "earth",
  //       icon: faWater,
  //       src: "/videos/hailuolabs-_test_video.mp4",
  //       description: "Drift beneath the surface.",
  //     },
  //     {
  //       id: "happiness",
  //       name: "happiness",
  //       icon: faWind,
  //       src: "/videos/openart_test_video.mp4",
  //       description: "Find a little space among the mountains.",
  //     },
  //     {
  //       id: "silence",
  //       name: "silence",
  //       icon: faFire,
  //       src: "/videos/Yulm_podcast.mp4",
  //       description: "Settle into a quieter moment.",
  //     },],
  // },
  SolayulmUniverse: {
    label: "Solayulm Universe",
    description: "Sol, Yulm and Nomi episodes",
    videos: [{
        id: "pilot",
        name: "Episode 1",
        icon: faLeaf,
        src: videoUrl("solayulm-media/solayulm-universe/Pilot_Episode_full.mp4"),
        description: "A quiet journey through the trees.",
      },
      {
        id: "episode2",
        name: "Episode 2",
        icon: faWater,
        src: videoUrl("solayulm-media/solayulm-universe/Episode_2_Full_video.mp4"),
        description: "Drift beneath the surface.",
      },
      {
        id: "episode3",
        name: "Episode 3",
        icon: faWind,
        src: videoUrl("solayulm-media/solayulm-universe/Episode_3_Full_Video.mp4"),
        description: "Find a little space among the mountains.",
      },
      {
        id: "episode4",
        name: "Episode 4",
        icon: faFire,
        src: videoUrl("solayulm-media/solayulm-universe/Episode_4_Full_Video.mp4"),
        description: "Settle into a quieter moment.",
      },
      {
        id: "episode5",
        name: "Episode 5",
        icon: faFire,
        src: videoUrl("solayulm-media/solayulm-universe/Episode_5_Full_Video.mp4"),
        description: "Settle into a quieter moment.",
      },
      {
        id: "episode6",
        name: "Episode 6",
        icon: faFire,
        src: videoUrl("solayulm-media/solayulm-universe/Episode_6_Temp_Full_Movie.mp4"),
        description: "Settle into a quieter moment.",
      },
      {
        id: "episode7",
        name: "Episode 7",
        icon: faFire,
        src: videoUrl("solayulm-media/solayulm-universe/Episode_7_Temp_Full.mp4"),
        description: "Settle into a quieter moment.",
      },
    ],}
};

const DriftLounge = () => {
  const navigate = useNavigate();

  const [showTransmission, setShowTransmission] = useState(false);
  const [activeCollection, setActiveCollection] = useState("QuietCartoons");
  const [selectedVideoId, setSelectedVideoId] = useState("");

  const collection = collections[activeCollection];

  const selectedVideo =
    collection.videos.find(
      (video) => video.id === selectedVideoId
    ) || collection.videos[0] || null;

  const changeCollection = (id) => {
    setActiveCollection(id);
    setSelectedVideoId("");
  };

  return (
    <>
      <Helmet>
        <title>Drift Lounge | Solayulm</title>
        <meta
          name="description"
          content="A place to drift from the noise. Explore gentle cartoons, peaceful visual journeys and little moments."
        />
      </Helmet>

      <main className={styles.galaxyPage}>

        <header className={styles.deckHeader}>
          <h1 className={styles.deckTitle}>Drift Lounge</h1>
          <p className={styles.deckSubtitle}>
            A place to drift from the noise
          </p>
        </header>

        <div className={styles.deckContent}>

          {/* EXPERIENCE SELECTION */}
          <section className={styles.controlPanel}>
            <h2 className={styles.sectionTitle}>
              Select Your Experience
            </h2>

            <div className={styles.collectionButtons}>
              {Object.entries(collections).map(([id, item]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => changeCollection(id)}
                  className={`${styles.toolButton} ${
                    activeCollection === id
                      ? styles.selectedButton
                      : ""
                  }`}
                  aria-pressed={activeCollection === id}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </section>

          {/* VIEWING AREA */}
          <section className={styles.featurePanel}>

            <div className={styles.featureHeading}>
              <h2 className={styles.featureTitle}>
                {collection.label}
              </h2>

              <p className={styles.featureText}>
                {collection.description}
              </p>
            </div>

            {/* VIDEO LEFT / SELECTION RIGHT */}
            <div className={styles.viewingLayout}>

              <div className={styles.viewingScreen}>
                {selectedVideo?.src ? (
                  <video
                    key={selectedVideo.src}
                    className={styles.deckVideo}
                    src={selectedVideo.src}
                    controls
                    playsInline
                    preload="metadata"
                  >
                    Your browser does not support HTML video.
                  </video>
                ) : (
                  <div className={styles.emptyScreen}>
                    <span className={styles.screenEyebrow}>
                      INCOMING CONTENT
                    </span>

                    <h3>
                      {activeCollection === "QuietCartoons"
                        ? "Your quiet cartoons will appear here"
                        : "A little more time in this world"}
                    </h3>

                    <p>
                      {activeCollection === "QuietCartoons"
                        ? "A collection of slower stories is on its way."
                        : "This collection is being prepared. Check back soon."}
                    </p>
                  </div>
                )}
              </div>

              {/* RIGHT-HAND VIEW SELECTION */}
              <aside className={styles.viewSelector}>

                <h3 className={styles.selectorTitle}>
                  Choose Your View
                </h3>

                {collection.videos.length > 0 ? (
                  <div className={styles.videoButtons}>
                    {collection.videos.map((video) => (
                      <button
                        key={video.id}
                        type="button"
                        onClick={() =>
                          setSelectedVideoId(video.id)
                        }
                        className={`${styles.videoButton} ${
                          selectedVideo?.id === video.id
                            ? styles.selectedVideoButton
                            : ""
                        }`}
                        aria-pressed={selectedVideo?.id === video.id}
                      >
                        <FontAwesomeIcon icon={video.icon} />
                        <span>{video.name}</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className={styles.selectorPlaceholder}>
                    <span>NEW VIEWS</span>
                    <p>
                      Your viewing choices will appear here as
                      this collection grows.
                    </p>
                  </div>
                )}

                {selectedVideo && (
                  <div className={styles.nowPlaying}>
                    <span className={styles.nowPlayingLabel}>
                      NOW VIEWING
                    </span>

                    <strong>{selectedVideo.name}</strong>

                    <p>{selectedVideo.description}</p>
                  </div>
                )}

              </aside>
            </div>
          </section>
        </div>

        {/* EXIT */}
        <div className={styles.exitSection}>
          <button
            type="button"
            className={styles.customExitBtn}
            onClick={() => setShowTransmission(true)}
          >
            Return to Rooms
          </button>
        </div>

        <IncomingTransmission
          isOpen={showTransmission}
          onClose={() => setShowTransmission(false)}
          onContinue={() => navigate("/Rooms")}
        />

      </main>
    </>
  );
};

export default DriftLounge;
