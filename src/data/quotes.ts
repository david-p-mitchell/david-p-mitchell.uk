export type Quote = {
    id: number;
  text: string;
  author: string;
  imgAuthor ?: string;
    source?: string;
    years?: string;
    tags?: string[];
};
export const quotes: Quote[] = [
    {
        id: 1,
        text: "Jesus Christ went more willingly to the cross, than we do to the throne of grace.",
        author: "Jonathan Watson",
        source: "Heaven Taken By Storm",
        years: "1620-1686",
        tags: ["grace", "cross", "salvation", "prayer"]
    },
    {
        id: 2,
        text: "God is too good to be unkind and He is too wise to be mistaken. And when we cannot trace His hand, we must trust His heart.",
        author: "Charles Spurgeon",
        imgAuthor: "https://images.gr-assets.com/authors/1283124007p8/2876959.jpg",
        years: "1834-1892",
        tags: ["God", "wisdom", "trust"]
    },
    {
        id: 3,
        text: "God comes down to us by his Spirit, and we go up to him by prayer.",
        author: "Thomas Watson",
        source: "The Ten Commandments",
        years: "1620-1686",
        tags: ["God", "spirit", "prayer"]
    },
    {
        id: 4,
        text: "If you set your love on worldly things, they will not satisfy.",
        author: "Thomas Watson",
        source: "All Things for Good",
        years: "1620-1686",
        tags: ["God", "love", "worldly"]
    },
    {
        id: 5,
        text: "Every time we draw our breath—we suck in mercy!",
        author: "Thomas Watson",
        source: "The Ten Commandments",
        years: "1620-1686",
        tags: ["God", "mercy", "grace"]
    },
    {
        id: 6,
        text: "What is it to glorify God? Glorifying God consists in four things:  1. Appreciation.\t 2. Adoration.\t 3. Affection.\t 4. Subjection.\t   This is the yearly rent we pay to the crown of heaven.",
        author: "Thomas Watson",
        source: "A Body of Divinity: Contained in Sermons upon the Westminster Assembly's Catechism",
        years: "1620-1686",
        tags: ["God", "glorify", "worship"]
    },
    {
        id: 7,
        text: "Obedience without fervency, is like a sacrifice without fire. Why should not our obedience be lively and fervent? God deserves the flower and strength of our affections.",
        author: "Thomas Watson",
        source: "The Ten Commandments",
        years: "1620-1686",
        tags: ["God", "mercy", "grace"]
    },
    { 
        id:8,
        text: "The goal of theology is the worship of God. The posture of theology is on one’s knees. The mode of theology is repentance.",
        author: "Sinclair Ferguson",
        tags: ["Theology"]
    },
    {
        id:9,
        text:"Repentance is a characteristic of the whole life, not the action of a single moment.",
        author: "Sinclair Ferguson",
        tags: ["faith", "repentance"]
    },
    {
        id:10,
        text:"God has chosen us. Our status is not a matter of our worthiness, but of His love.",
        author: "Sinclair Ferguson",
        tags: ["status", "standing", "GodsLove"]
    },
    {
        id:11,
        text:"Knowing God is your single greatest privilege as a Christian.",
        author: "Sinclair Ferguson",
        tags: ["God", "KnowingGod", "privilege"]
    },
    {
        id:12,
        text: "If I could hear Christ praying for me in the next room, I would not fear a million enemies. Yet distance makes no difference. He is praying for me.",
        author: "Robert Murray M'Cheyne",
        tags:["Prayer", "Intercession"]
    },
    {
      id:13,
      text: "In the morning, prayer is a golden key—to open the heart for God's service; and in the evening, prayer is an iron lock—to guard the heart against sin.",
      author: "William Secker",
      source: "The Consistent Christian (1660)",
      tags:["Prayer", "Intercession"]
    },
    {
      id:14,
      text: "It is a good rule never to look into the face of man in the morning till you have looked into the face of God.",
      author: "Charles Spurgeon",
      source: "Morning and Evening Songs",
      tags:["Prayer", "Intercession"]
    },
    {
      id:15,
      text: "Sometimes we think we are too busy to pray. That also is a great mistake, for praying is a saving of time. … God can multiply our ability to make use of time. If we give the Lord his due, we shall have enough for all necessary purposes. In this matter seek first the kingdom of God and his righteousness, and all these things shall be added to you. Your other engagements will run smoothly if you do not forget your engagement with God.",
      author: "Charles Spurgeon",
      tags:["Prayer", "Time"]
    },
    {
      id:16,
      text: "\"Father, Father, into your hands I commit my spirit.\" That is a sweet way of living every day - committing everything to our Heavenly Father's hands, for those hands can do His child no unkindness.",
      author: "Charles Spurgeon",
      tags:["Prayer", "Spirit"]
    },
    {
      id:17,
      text: "How glorious is He that is the Beloved of our souls.",
      author: "John Owen"
    },
    {
      id:18,
      text: "Great prayer is the preface of great mercy.",
      author: "Charles Spurgeon",
      source: "Prayer—The Forerunner of Mercy (1857)",
      tags:["Prayer", "blessing"]
    },
    {
      id:19,
      text: "A fervent prayer will never find a cold reception with God.",
      author: "William Gurnall",
      tags:["Prayer"]
    },
    {
      id:20,
      text: "When our troubles are greatest, our recourse to God should be nearest. Christ in His agony prayed more earnestly. Thus He teaches us that prayer is the best...",
      author: "Matthew Henry",
      tags:["Prayer", "Suffering"]
    },
    {
      id:21,
      text: "The first fresh hour of every morning should be dedicated to the Lord, whose mercy gladdens it with golden light.",
      author: "Charles Spurgeon",
      tags:["Prayer"]
    },
    {
      id:22,
      text: "If you are not ready to pray, you are not ready to live.",
      author: "Jeremiah Burroughs",
      tags:["Prayer", "Living"]
    },
    {
      id:23,
      text: "He that runs from God in the morning will hardly find him at the close of the day.",
      author: "John Bunyan",
      source: "The Whole Works of John Bunyan",
      tags:["Prayer", "Living"]
    },
    {
      id:24,
      text: "Always pray. Whether you feel like praying or not, still pray.",
      author: "Charles Spurgeon",
      tags:["Prayer"]
    },
    {
      id:25,
      text: "The power of prayer can never be overrated. If a man can but pray he can do anything.",
      author: "Charles Spurgeon",
      tags:["Prayer", "power"]
    },
    {
      id:26,
      text: "He that will not pray with all his heart, will soon pray with none at all. Faint prayers bring faint answers.",
      author: "Richard Baxter",
      source: "The Saints' Everlasting Rest",
      tags:["Prayer"]
    },
    {
      id:27,
      text: "Pray for all the congregations that meet on this day in the fear of the Lord; that the dew of the Spirit may fall with the manna of the word; that some souls may be converted, and others strengthened.",
      author: "Thomas Watson",
      tags:["Prayer"]
    },
    {
      id:28,
      text: "In every condition, whether of poverty, or sickness, or obscurity, or slander, or doubt: your covenant God will welcome your prayer and answer it from His holy place.",
      author: "Charles Spurgeon",
      tags:["Prayer"]
    },
    {
      id:30,
      text: "A purified heart will unteach the tongue all filthy impure speeches, and will give it holy restraint...",
      author: "Robert Leighton",
      tags:["speech"]
    },
    {
      id:31,
      text: "If afflictions bring us closer to Jesus, to the Bible, and the prayer, they are, in truth, blessings.",
      author: "J.C. Ryle",
      tags:["afflictions", "bible", "prayer", "blessing"]
    },
    {
      id:32,
      text: "Let your cares drive you to God. I shall not mind if you have many of them if each one leads you to prayer. If every fret makes you lean more on the Beloved, it will be a benefit.",
      author: "Charles Spurgeon",
      tags:["afflictions", "prayer", "blessing"]
    },
    {
      id:33,
      text: "There are multitudes around you who are blinded by the god of this world. Pray for eyes to see them, hearts to love them, and zeal to reach them, for the fields are white for harvest.",
      author: "Charles Spurgeon"
    },

    {
        id:34,
        text: "Some people think God does not like to be troubled with our constent coming and asking. The way to trouble God is not to come at all.",
        author: "D.L. Moody",
        tags:["Prayer", "Intercession"]
    }
];