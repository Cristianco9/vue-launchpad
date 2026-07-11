const rocketsList = [
    {
        id: "5e9d0d95eda69955f709d1eb",
        name: "Falcon 1",
        active: false,
        stages: 2,
        cost_per_launch: 6700000,
        success_rate_pct: 40,
        description: "The Falcon 1 was an expendable launch system privately developed and manufactured by SpaceX during 2006-2009. On 28 September 2008, Falcon 1 became the first privately-developed liquid-fuel launch vehicle to go orbital.",
        height: { meters: 22.25 },
        mass: { kg: 30146 },
        engines: {
            number: 1,
            thrust_sea_level: { kN: 420 }
        },
        flickr_images: [
            "https://imgur.com/DaCfMsj.jpg",
            "https://imgur.com/azYafd8.jpg"
        ]
    },
    {
        id: "5e9d0d95eda69955f709d1ec",
        name: "Falcon 9",
        active: true,
        stages: 2,
        cost_per_launch: 67000000,
        success_rate_pct: 98,
        description: "Falcon 9 is a two-stage rocket designed and manufactured by SpaceX for the reliable and safe transport of satellites and the Dragon spacecraft into orbit. Falcon 9 is the world's first orbital class reusable rocket.",
        height: { meters: 70 },
        mass: { kg: 549054 },
        engines: {
            number: 9,
            thrust_sea_level: { kN: 7607 }
        },
        flickr_images: [
            "https://farm1.staticflickr.com/929/28787338307_3453a11a77_b.jpg",
            "https://farm4.staticflickr.com/3955/32915197674_eee74d81bb_b.jpg"
        ]
    },
    {
        id: "5e9d0d95eda69955f709d1ed",
        name: "Falcon Heavy",
        active: true,
        stages: 2,
        cost_per_launch: 97000000,
        success_rate_pct: 100,
        description: "With the ability to lift into orbit over 54 metric tons (119,000 lb), Falcon Heavy is one of the most capable rockets flying. By comparison, the Falcon Heavy can lift more than twice the payload of the next closest operational vehicle.",
        height: { meters: 70 },
        mass: { kg: 1420788 },
        engines: {
            number: 27,
            thrust_sea_level: { kN: 22819 }
        },
        flickr_images: [
            "https://farm5.staticflickr.com/4599/38583829295_581f34dd84_b.jpg",
            "https://farm5.staticflickr.com/4645/38583830575_3f0f7215e6_b.jpg"
        ]
    },
    {
        id: "5e9d0d96eda699382d09d1ee",
        name: "Starship",
        active: false,
        stages: 2,
        cost_per_launch: 10000000,
        success_rate_pct: 0,
        description: "Starship is a fully reusable super heavy-lift launch vehicle under development by SpaceX. Standing 120 meters tall, it is the largest and most powerful rocket ever built, designed for missions to the Moon, Mars, and beyond.",
        height: { meters: 120 },
        mass: { kg: 5000000 },
        engines: {
            number: 33,
            thrust_sea_level: { kN: 74000 }
        },
        flickr_images: [
            "https://live.staticflickr.com/65535/52832979205_79aab67153_b.jpg"
        ]
    }
];

export default rocketsList;