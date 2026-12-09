import { useState } from 'react';
import HTMLFlipBook from 'react-pageflip';

import earthSide0 from '../assets/images/Projects/proj3/EarthSide[0].jpg';
import earthSide1 from '../assets/images/Projects/proj3/EarthSide[1].jpg';
import earthSide2 from '../assets/images/Projects/proj3/EarthSide[2].jpg';
import earthSide3 from '../assets/images/Projects/proj3/EarthSide[3].jpg';
import earthSide4 from '../assets/images/Projects/proj3/EarthSide[4].jpg';
import earthSide5 from '../assets/images/Projects/proj3/EarthSide[5].jpg';
import earthSide6 from '../assets/images/Projects/proj3/EarthSide[6].jpg';
import moonSide0 from '../assets/images/Projects/proj3/MoonSide[0].jpg';
import moonSide1 from '../assets/images/Projects/proj3/MoonSide[1].jpg';
import moonSide2 from '../assets/images/Projects/proj3/MoonSide[2].jpg';
import moonSide3 from '../assets/images/Projects/proj3/MoonSide[3].jpg';
import moonSide4 from '../assets/images/Projects/proj3/MoonSide[4].jpg';
import moonSide5 from '../assets/images/Projects/proj3/MoonSide[5].jpg';
import moonSide6 from '../assets/images/Projects/proj3/MoonSide[6].jpg';

const earthSideImages = [
    earthSide0,
    earthSide1,
    earthSide2,
    earthSide3,
    earthSide4,
    earthSide5,
    earthSide6
];

const moonSideImages = [
    moonSide0,
    moonSide1,
    moonSide2,
    moonSide3,
    moonSide4,
    moonSide5,
    moonSide6
];

function ScholProject3({ lineHeightPixels, marginSize }) {
    const pageWidth = window.innerWidth;
    const bookWidth = Math.max(140, Math.min((pageWidth - marginSize * 2 - 32) / 2, 600));
    const [showEarthSide, setShowEarthSide] = useState(true);
    const projectImages = showEarthSide ? earthSideImages : moonSideImages;
    const sideName = showEarthSide ? 'Earth' : 'Moon';

    return (
        <div
            className="page-home page-about"
            style={{
                lineHeight: `${lineHeightPixels}px`,
                width: `${pageWidth - marginSize - 1}px`,
                height: '100%',
                fontSize: `${lineHeightPixels}px`
            }}
        >
            <div>
                <p
                    style={{
                        lineHeight: `${2 * lineHeightPixels}px`,
                        fontSize: `${2 * lineHeightPixels}px`,
                        marginTop: '0px'
                    }}
                >
                    Project 3
                </p>

                <button
                    type="button"
                    onClick={() => setShowEarthSide((current) => !current)}
                >
                    Switch to {showEarthSide ? 'Moon' : 'Earth'} Side
                </button>

                <div className="school-project-layout">
                    <HTMLFlipBook
                        key={sideName}
                        width={bookWidth}
                        height={Math.round(bookWidth * 1.4)}
                        size="stretch"
                        minWidth={140}
                        maxWidth={600}
                        minHeight={196}
                        maxHeight={840}
                        usePortrait={false}
                    >
                        {projectImages.flatMap((image, index) =>
                            ['left', 'right'].map((half) => (
                                <div
                                    className="project3-flip-page"
                                    key={`${image}-${half}`}
                                    style={{
                                        position: 'relative',
                                        overflow: 'hidden',
                                        backgroundColor: '#fff'
                                    }}
                                >
                                    <img
                                        src={image}
                                        alt={half === 'left'
                                            ? `Project 3 ${sideName} Side spread ${index + 1}`
                                            : ''}
                                        style={{
                                            position: 'absolute',
                                            top: 0,
                                            left: half === 'left' ? 0 : '-100%',
                                            width: '200%',
                                            height: '100%',
                                            maxWidth: 'none',
                                            objectFit: 'contain'
                                        }}
                                    />
                                </div>
                            ))
                        )}
                    </HTMLFlipBook>
                </div>

                <section className="about-section">
                    <h2 className="about-section-title">Statement:</h2>
                    <p>I absolutely loved working on this piece. I had several different ideas at the start sort of brainstorming phase including having the entire thing be round (like printed on round paper) however I decided on something a bit more practical here. My main inspiration for the invertable design is playing cards where they can be viewed from both upright and upside down. The word inspiration for the text "Vemödalen", was something I chose because it spoke to some of my own thoughts and worries personally. I sometimes struggle to see the originality and value in my own creation. This is why there are the sort of dual messages that come with both readings of this text as it is something I am still struggling with. </p>
                </section>
            </div>
        </div>
    );
}

export default ScholProject3;
