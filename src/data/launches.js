const launchesList = [
    {
        id: "5eb87cd9ffd86e000604b32a",
        flight_number: 1,
        name: "FalconSat",
        date_utc: "2006-03-24T22:30:00.000Z",
        date_precision: "hour",
        upcoming: false,
        details: "Engine failure at 33 seconds and loss of vehicle",
        success: false,
        static_fire_date_utc: "2006-03-17T00:00:00.000Z",
        net: false,
        window: 0,
        rocket: "Falcon 1",
        links: {
            patch: {
                small: "https://images2.imgbox.com/3c/0e/T8iJcSN3_o.png",
                large: "https://images2.imgbox.com/40/e3/GypSkayF_o.png"
            },
            webcast: "https://www.youtube.com/watch?v=0a_00nJ_Y88",
            wikipedia: "https://en.wikipedia.org/wiki/DemoSat",
            presskit: null,
        }
    },
    {
        id: "5eb87cdaffd86e000604b32b",
        flight_number: 2,
        name: "DemoSat",
        date_utc: "2007-03-21T01:10:00.000Z",
        date_precision: "hour",
        upcoming: false,
        details: "Successful first stage burn and transition to second stage, maximum altitude 289 km, Premature engine shutdown at T+7 min 30 s, Failed to reach orbit",
        success: false,
        static_fire_date_utc: null,
        net: false,
        window: 0,
        rocket: "Falcon 1",
        links: {
            patch: {
                small: "https://images2.imgbox.com/be/e7/iNqsqVYM_o.png",
                large: "https://images2.imgbox.com/4f/ab/55wrpAya_o.png"
            },
            webcast: "https://www.youtube.com/watch?v=Lk4zQ2wP-Nc",
            wikipedia: "https://en.wikipedia.org/wiki/DemoSat",
            presskit: null,
        }
    },
    {
        id: "5eb87cdbffd86e000604b32c",
        flight_number: 3,
        name: "Trailblazer",
        date_utc: "2008-08-03T03:34:00.000Z",
        date_precision: "hour",
        upcoming: false,
        details: "On August 2, 2008 SpaceX's Falcon 1 flew for the third time. The first stage performed nominally. However, a problem occurred when a newly installed separation system caused the stages to collide.",
        success: false,
        static_fire_date_utc: null,
        net: false,
        window: 0,
        rocket: "Falcon 1",
        links: {
            patch: {
                small: "https://images2.imgbox.com/4a/80/k1oAkY0k_o.png",
                large: "https://images2.imgbox.com/5b/02/QoqkXi6q_o.png"
            },
            webcast: "https://www.youtube.com/watch?v=v0w9p3U8860",
            wikipedia: "https://en.wikipedia.org/wiki/Trailblazer_(satellite)",
            presskit: null,
        }
    },
    {
        id: "5eb87cdbffd86e000604b32d",
        flight_number: 4,
        name: "RatSat",
        date_utc: "2008-09-28T23:15:00.000Z",
        date_precision: "hour",
        upcoming: false,
        details: "Falcon 1 made history as the first privately developed liquid fuel rocket to reach Earth orbit.",
        success: true,
        static_fire_date_utc: "2008-09-20T00:00:00.000Z",
        net: false,
        window: 0,
        rocket: "Falcon 1",
        links: {
            patch: {
                small: "https://images2.imgbox.com/e9/c9/T8CfiSYb_o.png",
                large: "https://images2.imgbox.com/e0/a7/FNjvKlXW_o.png"
            },
            webcast: "https://www.youtube.com/watch?v=dLqDsR0WDRo",
            wikipedia: "https://en.wikipedia.org/wiki/RatSat",
            presskit: null,
        }
    },
    {
        id: "5eb87cdcffd86e000604b32e",
        flight_number: 5,
        name: "RazakSat",
        date_utc: "2009-07-13T03:35:00.000Z",
        date_precision: "hour",
        upcoming: false,
        details: "Falcon 1 Flight 5 was a success carrying RazakSat to orbit for Malaysia.",
        success: true,
        static_fire_date_utc: null,
        net: false,
        window: 0,
        rocket: "Falcon 1",
        links: {
            patch: {
                small: "https://images2.imgbox.com/a3/80/xvOQ2HEr_o.png",
                large: "https://images2.imgbox.com/2c/38/IHlMHhMM_o.png"
            },
            webcast: "https://www.youtube.com/watch?v=yTaIDooc8Og",
            wikipedia: "https://en.wikipedia.org/wiki/RazakSAT",
            presskit: null,
        }
    },
    {
        id: "5eb87cddffd86e000604b32f",
        flight_number: 6,
        name: "Falcon 9 Test Flight",
        date_utc: "2010-06-04T18:45:00.000Z",
        date_precision: "hour",
        upcoming: false,
        details: "Maiden flight of Falcon 9 rocket with the Dragon spacecraft simulator.",
        success: true,
        static_fire_date_utc: "2010-03-13T00:00:00.000Z",
        net: false,
        window: 0,
        rocket: "Falcon 9",
        links: {
            patch: {
                small: "https://images2.imgbox.com/3f/02/jGqHbMRt_o.png",
                large: "https://images2.imgbox.com/a1/38/5bG2b0sO_o.png"
            },
            webcast: "https://www.youtube.com/watch?v=nxSxgBKlYws",
            wikipedia: "https://en.wikipedia.org/wiki/Falcon_9_v1.0",
            presskit: null,
        }
    },
    {
        id: "5eb87cdfffd86e000604b330",
        flight_number: 7,
        name: "COTS 1",
        date_utc: "2010-12-08T15:43:00.000Z",
        date_precision: "hour",
        upcoming: false,
        details: "First Dragon spacecraft flight. Dragon orbited Earth twice before splashing down in the Pacific Ocean.",
        success: true,
        static_fire_date_utc: null,
        net: false,
        window: 0,
        rocket: "Falcon 9",
        links: {
            patch: {
                small: "https://images2.imgbox.com/4c/3b/pEMNHVAd_o.png",
                large: "https://images2.imgbox.com/83/6c/EVdB9AB4_o.png"
            },
            webcast: "https://www.youtube.com/watch?v=c25h_-_4fBQ",
            wikipedia: "https://en.wikipedia.org/wiki/COTS_Demo_Flight_1",
            presskit: null,
        }
    },
    {
        id: "5eb87ce0ffd86e000604b331",
        flight_number: 8,
        name: "COTS 2",
        date_utc: "2012-05-22T07:44:00.000Z",
        date_precision: "hour",
        upcoming: false,
        details: "Dragon spacecraft docked with ISS for the first time by a commercial vehicle.",
        success: true,
        static_fire_date_utc: null,
        net: false,
        window: 0,
        rocket: "Falcon 9",
        links: {
            patch: {
                small: "https://images2.imgbox.com/94/f2/NN6Ph45r_o.png",
                large: "https://images2.imgbox.com/8b/a3/fZp6ofaL_o.png"
            },
            webcast: "https://www.youtube.com/watch?v=nOBGKBJGD4Q",
            wikipedia: "https://en.wikipedia.org/wiki/SpaceX_COTS_Demo_Flight_2",
            presskit: null,
        }
    },
    {
        id: "5eb87ce1ffd86e000604b332",
        flight_number: 9,
        name: "CRS-1",
        date_utc: "2012-10-08T00:35:00.000Z",
        date_precision: "hour",
        upcoming: false,
        details: "First operational CRS mission to ISS. Secondary payload Orbcomm OG2 satellite was lost.",
        success: true,
        static_fire_date_utc: null,
        net: false,
        window: 0,
        rocket: "Falcon 9",
        links: {
            patch: {
                small: "https://images2.imgbox.com/6c/cb/na1tzhHs_o.png",
                large: "https://images2.imgbox.com/4b/bd/d8UmasQL_o.png"
            },
            webcast: "https://www.youtube.com/watch?v=gMBNm4EBqaA",
            wikipedia: "https://en.wikipedia.org/wiki/SpaceX_CRS-1",
            presskit: null,
        }
    },
    {
        id: "5eb87ce2ffd86e000604b333",
        flight_number: 10,
        name: "CRS-2",
        date_utc: "2013-03-01T15:10:00.000Z",
        date_precision: "hour",
        upcoming: false,
        details: "Second CRS mission to ISS. Dragon berthed with ISS for 23 days.",
        success: true,
        static_fire_date_utc: null,
        net: false,
        window: 0,
        rocket: "Falcon 9",
        links: {
            patch: {
                small: "https://images2.imgbox.com/4b/b9/oS8ezl6V_o.png",
                large: "https://images2.imgbox.com/c6/ae/ndM4oPFa_o.png"
            },
            webcast: "https://www.youtube.com/watch?v=xsZSXav4wI8",
            wikipedia: "https://en.wikipedia.org/wiki/SpaceX_CRS-2",
            presskit: null,
        }
    },
    {
        id: "5eb87ce3ffd86e000604b334",
        flight_number: 11,
        name: "CASSIOPE",
        date_utc: "2013-09-29T16:00:00.000Z",
        date_precision: "hour",
        upcoming: false,
        details: "First Falcon 9 v1.1 launch. First attempt at a controlled ocean landing of the first stage.",
        success: true,
        static_fire_date_utc: null,
        net: false,
        window: 0,
        rocket: "Falcon 9 v1.1",
        links: {
            patch: {
                small: "https://images2.imgbox.com/4c/bf/t3OIAQXM_o.png",
                large: "https://images2.imgbox.com/a4/9b/E1Xdz0Cm_o.png"
            },
            webcast: "https://www.youtube.com/watch?v=iYO_o_piMCs",
            wikipedia: "https://en.wikipedia.org/wiki/CASSIOPE",
            presskit: null,
        }
    },
    {
        id: "5eb87ce4ffd86e000604b335",
        flight_number: 12,
        name: "SES-8",
        date_utc: "2014-03-06T18:25:00.000Z",
        date_precision: "hour",
        upcoming: false,
        details: "First SpaceX GTO mission. First use of a three-engine boost back.",
        success: true,
        static_fire_date_utc: null,
        net: false,
        window: 0,
        rocket: "Falcon 9 v1.1",
        links: {
            patch: {
                small: "https://images2.imgbox.com/95/37/KGeGO3Y1_o.png",
                large: "https://images2.imgbox.com/15/bc/fIqlsODZ_o.png"
            },
            webcast: "https://www.youtube.com/watch?v=wrTsqc9Fmsg",
            wikipedia: "https://en.wikipedia.org/wiki/SES-8",
            presskit: null,
        }
    },
    {
        id: "5eb87ce5ffd86e000604b336",
        flight_number: 13,
        name: "Thaicom 6",
        date_utc: "2014-01-06T22:06:00.000Z",
        date_precision: "hour",
        upcoming: false,
        details: "Second GTO mission for SpaceX. Thaicom 6 satellite for Thailand.",
        success: true,
        static_fire_date_utc: null,
        net: false,
        window: 0,
        rocket: "Falcon 9 v1.1",
        links: {
            patch: {
                small: "https://images2.imgbox.com/3e/71/OTxJTPPq_o.png",
                large: "https://images2.imgbox.com/71/99/K8fHp3oN_o.png"
            },
            webcast: "https://www.youtube.com/watch?v=8X7RS0MgqnM",
            wikipedia: "https://en.wikipedia.org/wiki/Thaicom_6",
            presskit: null,
        }
    },
    {
        id: "5eb87ce6ffd86e000604b337",
        flight_number: 14,
        name: "CRS-3",
        date_utc: "2014-04-18T19:25:00.000Z",
        date_precision: "hour",
        upcoming: false,
        details: "First Dragon resupply mission under the CRS contract. First use of landing legs.",
        success: true,
        static_fire_date_utc: null,
        net: false,
        window: 0,
        rocket: "Falcon 9 v1.1",
        links: {
            patch: {
                small: "https://images2.imgbox.com/92/60/ydkCJGqM_o.png",
                large: "https://images2.imgbox.com/8c/f0/TmeLgMmM_o.png"
            },
            webcast: "https://www.youtube.com/watch?v=ZUMREFNxKWs",
            wikipedia: "https://en.wikipedia.org/wiki/SpaceX_CRS-3",
            presskit: null,
        }
    },
    {
        id: "5eb87ce7ffd86e000604b338",
        flight_number: 15,
        name: "OrbComm OG2 Mission 1",
        date_utc: "2014-07-14T15:15:00.000Z",
        date_precision: "hour",
        upcoming: false,
        details: "First commercial mission using the Falcon 9 v1.1 full-thrust variant.",
        success: true,
        static_fire_date_utc: null,
        net: false,
        window: 0,
        rocket: "Falcon 9 v1.1",
        links: {
            patch: {
                small: "https://images2.imgbox.com/be/24/pAJQpFY7_o.png",
                large: "https://images2.imgbox.com/1b/c2/8RDkFqGY_o.png"
            },
            webcast: "https://www.youtube.com/watch?v=0WjEgMaBsZ0",
            wikipedia: "https://en.wikipedia.org/wiki/OrbComm_OG2",
            presskit: null,
        }
    },
    {
        id: "5eb87ceaffd86e000604b33b",
        flight_number: 18,
        name: "CRS-5",
        date_utc: "2015-01-10T09:47:00.000Z",
        date_precision: "hour",
        upcoming: false,
        details: "First attempt to land Falcon 9 first stage on drone ship. The rocket nearly landed but ran out of hydraulic fluid.",
        success: true,
        static_fire_date_utc: null,
        net: false,
        window: 0,
        rocket: "Falcon 9 Full Thrust",
        links: {
            patch: {
                small: "https://images2.imgbox.com/71/b6/I5RTT3fX_o.png",
                large: "https://images2.imgbox.com/69/c3/6cccns81_o.png"
            },
            webcast: "https://www.youtube.com/watch?v=acT_KMbWWxo",
            wikipedia: "https://en.wikipedia.org/wiki/SpaceX_CRS-5",
            presskit: null,
        }
    },
    {
        id: "5eb87cf0ffd86e000604b340",
        flight_number: 21,
        name: "Orbcomm OG2 Mission 2",
        date_utc: "2015-12-22T01:29:00.000Z",
        date_precision: "hour",
        upcoming: false,
        details: "First successful landing of a Falcon 9 first stage at Landing Zone 1. SpaceX achieved reusability milestone.",
        success: true,
        static_fire_date_utc: null,
        net: false,
        window: 0,
        rocket: "Falcon 9 Full Thrust",
        links: {
            patch: {
                small: "https://images2.imgbox.com/f4/8b/NVMejSJz_o.png",
                large: "https://images2.imgbox.com/4c/bd/7NrK8Yvx_o.png"
            },
            webcast: "https://www.youtube.com/watch?v=O5bTbVbe4e4",
            wikipedia: "https://en.wikipedia.org/wiki/OrbComm_OG2",
            presskit: null,
        }
    },
    {
        id: "5eb87cf1ffd86e000604b341",
        flight_number: 22,
        name: "Jason-3",
        date_utc: "2016-01-17T18:42:00.000Z",
        date_precision: "hour",
        upcoming: false,
        details: "First drone ship landing attempt from the west coast. The rocket made it down but one landing leg didn't lock, causing it to tip over.",
        success: true,
        static_fire_date_utc: null,
        net: false,
        window: 0,
        rocket: "Falcon 9 Full Thrust",
        links: {
            patch: {
                small: "https://images2.imgbox.com/da/23/epvmpNYQ_o.png",
                large: "https://images2.imgbox.com/c6/b1/Zbe2vK0I_o.png"
            },
            webcast: "https://www.youtube.com/watch?v=HhsNhN9LSFE",
            wikipedia: "https://en.wikipedia.org/wiki/Jason-3",
            presskit: null,
        }
    },
    {
        id: "5eb87cf9ffd86e000604b349",
        flight_number: 29,
        name: "Iridium NEXT Mission 1",
        date_utc: "2017-01-14T17:54:00.000Z",
        date_precision: "hour",
        upcoming: false,
        details: "First of eight launches to deploy the Iridium NEXT satellite constellation. First successful drone ship landing on the West Coast.",
        success: true,
        static_fire_date_utc: null,
        net: false,
        window: 0,
        rocket: "Falcon 9 Full Thrust",
        links: {
            patch: {
                small: "https://images2.imgbox.com/b4/a4/ZrSBvNAb_o.png",
                large: "https://images2.imgbox.com/d3/dc/ABlGfSiA_o.png"
            },
            webcast: "https://www.youtube.com/watch?v=1MkcWK2PnsU",
            wikipedia: "https://en.wikipedia.org/wiki/Iridium_satellite_constellation",
            presskit: null,
        }
    },
    {
        id: "5eb87d13ffd86e000604b35c",
        flight_number: 64,
        name: "Starlink-1",
        date_utc: "2019-05-24T02:30:00.000Z",
        date_precision: "hour",
        upcoming: false,
        details: "First batch of 60 Starlink satellites. Proof-of-concept launch for SpaceX's internet constellation.",
        success: true,
        static_fire_date_utc: "2019-05-11T00:00:00.000Z",
        net: false,
        window: 0,
        rocket: "Falcon 9 Block 5",
        links: {
            patch: {
                small: "https://images2.imgbox.com/9a/96/nLppz9HW_o.png",
                large: "https://images2.imgbox.com/9a/96/nLppz9HW_o.png"
            },
            webcast: "https://www.youtube.com/watch?v=p7x-SumbynI",
            wikipedia: "https://en.wikipedia.org/wiki/Starlink",
            presskit: null,
        }
    },
    {
        id: "5eb87d2effd86e000604b374",
        flight_number: 94,
        name: "Crew Dragon Demo-2",
        date_utc: "2020-05-30T19:22:00.000Z",
        date_precision: "hour",
        upcoming: false,
        details: "First crewed mission launched from American soil since 2011. Astronauts Doug Hurley and Bob Behnken launched to ISS.",
        success: true,
        static_fire_date_utc: "2020-05-22T00:00:00.000Z",
        net: false,
        window: 0,
        rocket: "Falcon 9 Block 5",
        links: {
            patch: {
                small: "https://images2.imgbox.com/96/66/kMxJBswA_o.png",
                large: "https://images2.imgbox.com/a2/fb/GBMjpzz0_o.png"
            },
            webcast: "https://www.youtube.com/watch?v=xY96v0OIcK4",
            wikipedia: "https://en.wikipedia.org/wiki/Crew_Dragon_Demo-2",
            presskit: "https://www.nasa.gov/sites/default/files/atoms/files/commercialcrew_dm2_press_kit.pdf",
        }
    },
    {
        id: "5eb87d42ffd86e000604b384",
        flight_number: 108,
        name: "Transporter-1",
        date_utc: "2021-01-24T15:00:00.000Z",
        date_precision: "hour",
        upcoming: false,
        details: "Record-breaking rideshare mission carrying 143 spacecraft to SSO — the most spacecraft ever deployed on a single rocket.",
        success: true,
        static_fire_date_utc: "2021-01-18T00:00:00.000Z",
        net: false,
        window: 0,
        rocket: "Falcon 9 Block 5",
        links: {
            patch: {
                small: "https://images2.imgbox.com/4c/92/ZhZiJFaQ_o.png",
                large: "https://images2.imgbox.com/4c/92/ZhZiJFaQ_o.png"
            },
            webcast: "https://www.youtube.com/watch?v=J442-ti-Dhg",
            wikipedia: "https://en.wikipedia.org/wiki/Transporter-1",
            presskit: null,
        }
    },
    {
        id: "62f3b4b9ca4ed89421bec11d",
        flight_number: 175,
        name: "Starlink Group 3-3",
        date_utc: "2022-09-11T00:10:00.000Z",
        date_precision: "hour",
        upcoming: false,
        details: "SpaceX launched 51 Starlink satellites to low-Earth orbit from Space Launch Complex 40.",
        success: true,
        static_fire_date_utc: null,
        net: false,
        window: 0,
        rocket: "Falcon 9 Block 5",
        links: {
            patch: {
                small: "https://images2.imgbox.com/9a/96/nLppz9HW_o.png",
                large: "https://images2.imgbox.com/9a/96/nLppz9HW_o.png"
            },
            webcast: "https://www.youtube.com/watch?v=AMHCxm4MlBk",
            wikipedia: null,
            presskit: null,
        }
    },
    {
        id: "63a4c7cd65b3d3b9d7d6cbff",
        flight_number: 192,
        name: "SWOT",
        date_utc: "2022-12-16T11:46:00.000Z",
        date_precision: "hour",
        upcoming: false,
        details: "NASA and CNES satellite to survey nearly all water on Earth's surface.",
        success: true,
        static_fire_date_utc: null,
        net: false,
        window: 0,
        rocket: "Falcon 9 Block 5",
        links: {
            patch: {
                small: "https://images2.imgbox.com/4c/92/ZhZiJFaQ_o.png",
                large: "https://images2.imgbox.com/4c/92/ZhZiJFaQ_o.png"
            },
            webcast: "https://www.youtube.com/watch?v=4yLUMWB8C-4",
            wikipedia: "https://en.wikipedia.org/wiki/SWOT_(satellite)",
            presskit: null,
        }
    },
    {
        id: "6423b5a7a5fe77e2c2521400",
        flight_number: 200,
        name: "Starship IFT-1",
        date_utc: "2023-04-20T13:33:00.000Z",
        date_precision: "hour",
        upcoming: false,
        details: "First integrated flight test of the full Starship system. The vehicle cleared the pad and flew for approximately 4 minutes before the flight termination system was activated.",
        success: false,
        static_fire_date_utc: null,
        net: false,
        window: 0,
        rocket: "Starship",
        links: {
            patch: {
                small: "https://images2.imgbox.com/9a/96/nLppz9HW_o.png",
                large: "https://images2.imgbox.com/9a/96/nLppz9HW_o.png"
            },
            webcast: "https://www.youtube.com/watch?v=wYpYx_8M1dM",
            wikipedia: "https://en.wikipedia.org/wiki/Starship_integrated_flight_test",
            presskit: null,
        }
    },
    {
        id: "6443b5a7a5fe77e2c2521401",
        flight_number: 210,
        name: "Crew-7",
        date_utc: "2023-08-26T03:27:00.000Z",
        date_precision: "hour",
        upcoming: false,
        details: "SpaceX's seventh operational crew rotation mission to the International Space Station for NASA.",
        success: true,
        static_fire_date_utc: null,
        net: false,
        window: 0,
        rocket: "Falcon 9 Block 5",
        links: {
            patch: {
                small: "https://images2.imgbox.com/40/0a/Hv9Cn8SX_o.png",
                large: "https://images2.imgbox.com/40/0a/Hv9Cn8SX_o.png"
            },
            webcast: "https://www.youtube.com/watch?v=NnoXORFXGS4",
            wikipedia: "https://en.wikipedia.org/wiki/SpaceX_Crew-7",
            presskit: null,
        }
    },
];

export default launchesList;