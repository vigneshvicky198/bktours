// PackageDetail.js
import React, { useState, useEffect} from 'react';
import { useParams, Link } from 'react-router-dom';
import './PackageDetail.css';
import { useNavigate } from "react-router-dom";
import bksecond2 from "../assets/bksecond2.png";
import bkfirst1 from "../assets/bkfirst1.png";
import bkreturn1 from "../assets/bkreturn1.png";
import bkid3 from "../assets/bkid3.JPG";


// Sample detailed package data with day information
const packageDetails = {

  1: {
    title: "(KL-DELHI-SIMLA-MANALI-AGRA-DELHI-KL)",
    description: "Experience the beauty of shimla views and temples",
    longDescription: "Our shimla package offers an unforgettable 8-day journey through the Island of Gods. You'll visit stunning beaches, ancient temples, and lush rice terraces. Enjoy traditional Balinese culture, cuisine, and hospitality while staying in luxurious accommodations.",
    duration: "8 days",
    price: "3950 RM",
    image:bkfirst1,
    inclusions: [
      "8 nights accommodation in twin sharing basis",
      "Daily breakfast",
      "Airport transfers",
      "Surface transfort by A/C Tourist coach",
      "Visit to losts of places",
      "Full time guide",
      "All transportation between destinations"
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in shimla",
        description: "Arrival at Shimla Check in Hotel, Evening walk at Mall road",
        image: "https://www.kayak.com/rimg/kimg/00/d1/623ea785c3873ee9.jpg?width=1366&height=768&crop=true",
        places: [
          {
            name: "Hotel check in",
            image: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/567485201.jpg?k=81d67a802b4c8deb2da20a5cbbd7356c788fe727e015df0543c57386bdf5bbce&o=&hp=1",
            description: "Check in Hotel, day free for Leisure"
          },
          {
            name: "Mall road",
            image: "https://travelsetu.com/apps/uploads/new_destinations_photos/destination/2023/12/13/4974bb82063549c15071bd8a7a5c4293_1000x1000.jpg",
            description: "Evening walk at Mall road"
          }
        ]
      },
      {
        day: "Day 2",
        title: "sight seeing Shimla",
        description: "After Breakfast sight seeing Shimla Evening shopping at Shimla",
        image: "https://s7ap1.scene7.com/is/image/incredibleindia/the-mall-road-shimla-himachal-pradesh-3-attr-hero?qlt=82&ts=1742177571287",
        places: [
          {
            name: "Kufri", 
            image: "https://images.moneycontrol.com/static-mcnews/2025/01/20250108041906_1.jpg?impolicy=website&width=770&height=431",
            description: "Discover Kufri: Shimla's Snowy Paradise"
          },
          {
            name: "Kali Bari Temple",
            image: "https://d3s17d6e02vnzq.cloudfront.net/0000/6/2024/04/21/kali-bari-temple-shimla-himachal-pradesh.webp",
            description: "Kali Bari Temple Shimla: A Spiritual Retreat"
          },
                    {
            name: "Jakhu Hills",
            image: "https://thrilltourism.com/storage/5427/7wXg7FQVmmn8gHYhbY3gHBaAvClKJCCOFUIV3AfJ.jpg",
            description: "Jakhu Hill In Himachal Is A Haven For Outdoor Enthusiasts"
          },
                    {
            name: "Shimla Summer Hills",
            image: "https://shimlatourism.co.in/images/places-to-visit/headers/summer-hill-shimla-india-tourism-entry-fee-timings-holidays-reviews-header.jpg",
            description: "Summer Hill is a charming suburb of Shimla"
          },
          {
            name: "Shimla State Museum",
            image: "https://royaleretreat.in/wp-content/uploads/2022/10/himachal-state-museum-shimla-tourism-entry-fee-timings-holidays-reviews-header-1024x512.jpg",
            description: "showcases the region's heritage and art, including clothing, jewellery, sculptures, paintings, and artifacts"
          },
        ]
      },
      {
        day: "Day 3",
        title: "way to Manali via manikaran",
        description: "way to Manali via manikaran vaishno devi, shopping at kullu",
        image: "https://bharatjourneys.com/wp-content/uploads/2023/02/image-shim-manali.jpg",
        places: [
          {
            name: "Manikaran Sahib",
            image: "https://tripsygirl.com/wp-content/uploads/2022/02/manikaran-sahib-himachal-pradesh-tripsygirl-scaled.jpg",
            description: "Manikaran Sahib is a significant pilgrimage center"
          },
                    {
            name: "Kasol valley",
            image: "https://www.indiadrivertours.com/wp-content/uploads/2020/11/tirthan-valley.jpg",
            description: "Kasol is famous for its beautiful Parvati Valley location, vibrant Israeli culture"
          },
                              {
            name: "Beas River",
            image: "https://www.ehimachal.org/wp-content/themes/ehimachal/assets/img/rivers/Beas-River-Himachal-Pradesh.webp",
            description: "The Beas River is famous for being the origin of the Kullu and Kangra valleys in the Himalayas"
          },
                              {
            name: "Vaishno Devi Temple",
            image: "https://myholidayhappiness.com/uploads/dechen-choekhor-mahavihara-monastery-4547.jpg",
            description: "The Vaishno Devi Temple in Shimla is not the famous pilgrimage site in Jammu but a smaller, local temple dedicated to the goddess Parvati"
          },
        ]
      },
      {
        day: "Day 4",
        title: "Manali to rohtang",
        description: "Snow game and skiing at rohtang and Overnight stay at manali",
        image: "https://5.imimg.com/data5/WA/PJ/XW/SELLER-6809467/summer-package-shimla-manali-rohtang-pass-tour-package-services.jpg",
        places: [
          {
            name: " Rohtang Pass",
            image: "https://travelsetu.com/apps/uploads/new_destinations_photos/destination/2023/12/13/21168c75222cad7bc4cf7256bdc721a9_1000x1000.jpg",
            description: "Rohtang Pass is renowned for its unparalleled natural beauty. The pass becomes a magnet for nature lovers"
          },
          {
            name: "Gulaba",
            image: "https://mysterioushimachal.wordpress.com/wp-content/uploads/2022/10/gulaba.jpg",
            description: "Gulaba is a tourist destination primarily because of its natural environment. It offers views of the surrounding mountains"
          },
          {
            name: "Marhi",
            image: "https://www.doxytourtroop.com/images/services/bWFuYWxp31382.jpg",
            description: "As famous as Rohtang Pass all over the country, Marhi is famous for its water sports",
          },
                              {
            name: "Kothi Gorge",
            image: "https://manalitourplanner.com/wp-content/uploads/2024/11/Kothi-Village.jpg",
            description: " Kothi Gorge is a natural formation on the Beas River near the village of Kothi, which is located at the base of the Rohtang Pass, about 15 km from Manali"
          },
        ]
      },
      {
        day: "Day 5",
        title: "Overnight stay at manali",
        description: "Visit manu temple,Dhungri temple,Overnight stay at manali ",
        image: "https://www.tripstorz.com/_astro/houses-surrounded-by-green-trees-in-manali-during-daytime.DAktkgeM_90jep.jpg",
        places: [
          {
            name: "Dhungri Temple",
            image: "https://discoverkullumanali.in/wp-content/uploads/2015/07/Hidimba-Devi-Temple-Manali-800x530.jpg",
            description: "The Dhungri Temple, also known as Hadimba Devi Temple, is a historic shrine in Manali, Himachal Pradesh, dedicated to the goddess Hadimba."
          },
          {
            name: "Manu Temple",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGn85oQH6YrFGO56wbX6RvWIyVb5gmw-kHIQ&s",
            description: "The history of Manu Temple in Manali is rooted in Hindu mythology, claiming it is the only temple in India dedicated to Sage Manu, the progenitor of humanity and the first lawgiver."
          },
                    {
            name: "Tibetan Monastery",
            image: "https://experiencemyindia.com/wp-content/uploads/2024/11/Manali-Gompa.jpg",
            description: "The Gadhan Thekchoking Gompa was constructed in the year 1969. The architecture of the monastery represents the Tibetan style of architecture designed with hued frescoes."
          },

        ]
      },
      {
        day: "Day 6",
        title: "Way to Agra via kullu",
        description: "After Breakfast Take Van to Agravia Kullu",
        image: "https://s7ap1.scene7.com/is/image/incredibleindia/chanderkhani%20pass-kullu-hp?qlt=82&ts=1726730672941",
        places: [
          {
            name: "Arraival at agra",
            image: "https://ucarecdn.com/0d212e1e-402e-459e-8105-1d511ea71c76/-/crop/5616x2950/0,398/-/resize/1200x630/",
            description: "Traditional Balinese dance performance with fire"
          },
          {
            name: "overnight stay in agra",
            image: "https://media.istockphoto.com/id/962204456/photo/the-taj-mahal-and-agra-town-at-dawn.jpg?s=612x612&w=0&k=20&c=9Qe1hQDSLONroPMR4P_L19dvVsxd3zAzYEylng8hros=",
            description: "Traditional market selling handicrafts, souvenirs and artworks"
          }
        ]
      },
      {
        day: "Day 7",
        title: "Tajmahal, Agra Fort",
        description: "Visit Tajmahal, Agra Fort, Tomb ofAkbar, Fatehpur Sikri",
        image: "https://content.r9cdn.net/rimg/dimg/f5/e5/a45c961d-city-29118-164803dbdc7.jpg?width=1366&height=768&xhint=1708&yhint=561&crop=true",
        places: [
          {
            name: "Tajmahal",
            image: "https://media.tacdn.com/media/attractions-splice-spp-674x446/0e/fa/e6/37.jpg",
            description: "The Taj Mahal is a renowned ivory-white marble mausoleum located in Agra, India, built by Mughal Emperor Shah Jahan in memory of his wife, Mumtaz Mahal, between 1631 and 1653"
          },
                    {
            name: "Agra Fort",
            image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Agra_03-2016_10_Agra_Fort.jpg/1200px-Agra_03-2016_10_Agra_Fort.jpg",
            description: "Agra Fort is famous as a former royal residence of the Mughal emperors, a UNESCO World Heritage site, and a significant historical monument that served as the center of Mughal power in India"
          },
                    {
            name: "Fatehpur Sikri",
            image: "https://d37rmf1ynyg9aw.cloudfront.net/fit-in/1280x1280/data/v4/resources/images/328fc4ee-b6d6-4882-9e87-d7342b1b15bb.jpg",
            description: "Agra is a city in India known for housing the Taj Mahal, while Fatehpur Sikri is a UNESCO World Heritage Site located 37 km from Agra, built by Mughal Emperor Akbar as his capital from 1571 to 1585"
          },
                    {
            name: " Tomb of Akbar",
            image: "https://www.rajasthandriver.com/img/attractions/667x445_akbar-tomb-sikandra-agra.jpg",
            description: "The Taj Mahal is a renowned ivory-white marble mausoleum located in Agra, India, built by Mughal Emperor Shah Jahan in memory of his wife, Mumtaz Mahal, between 1631 and 1653"
          }
        ]
      },
       {
        day: "Day 8",
        title: "India Gate and return",
        description: "Visit India Gate, Redfort,Qutub Minar Tour ends take flight to KL",
        image: "https://thumbs.dreamstime.com/b/india-gate-new-delhi-india-historical-memorial-89370507.jpg",
        places: [
          {
            name: "India Gate",
            image: "https://c.ndtvimg.com/2024-07/h9iksmpg_india-gate_625x300_11_July_24.jpg",
            description: "India Gate is famous as a prominent war memorial honoring Indian soldiers who died in World War I and other conflicts, and as a popular public gathering space and landmark in New Delhi"
          },
          {
            name: "Qutub Minar",
            image: "https://cdn.firstcry.com/education/2022/06/30175207/Essay-on-Qutub-Minar.jpg",
            description: "Qutub Minar was built over centuries, beginning with Qutub-ud-din Aibak in 1199 as a victory tower to celebrate the establishment of Muslim rule in Delhi"
          },
        ]
      },
    ]
  },
  2: {
    title: "(KL-VARANASI-AYODHYA)",
    description: "Explore the historic cities of Europe",
    longDescription: "This 10-day European adventure takes you through three iconic cities: Paris, Rome, and Barcelona. Experience world-famous landmarks, exquisite cuisine, and rich history as you travel through these magnificent destinations.",
    duration: "5 days",
    price: "2800 RM",
    image:bksecond2,
    inclusions: [
      "4 nights accommodation in twin sharing basis",
      "Daily breakfast",
      " Two International & Two Domestic air Tickets on Budget airlines Laggage20 Kg.",
      "Guided tours in each city",
      "Surface transport by A/C Tourist coach",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival at Varanasi Airport",
        description: "Arrival at varanasi airport stay at varanasi hotel tour start's evening",
        image: "https://cdn.vayaadventures.com/wp-content/uploads/iStock-1164329797-Varanasi-1-e1705171841552.jpg",
        places: [
          {
            name: " Ganga Aarathi",
            image: "https://eastindiantraveller.com/wp-content/uploads/2020/10/fb_img_1602601852796-1.jpg",
            description: "Ganga Aarti is a spiritual ritual of Hinduism, in which the aarti of Goddess Ganga is sung . It is mainly held on the Ganga Ghats of cities like Varanasi, Rishikesh and Haridwar"
          },
                    {
            name: "Ganga Boating",
            image: "https://media.tacdn.com/media/attractions-splice-spp-674x446/06/6c/7f/fe.jpg",
            description: "Boating on the Ganges River, especially in Varanasi, is a popular activity that offers a unique perspective on the city's spiritual and cultural life"
          },
                              {
            name: "Manikarnika Ghat",
            image: "https://s7ap1.scene7.com/is/image/incredibleindia/manikarnika-ghat-varanasi-uttar-pradesh-2-musthead-hero?qlt=82&ts=1727353279999",
            description: "BManikarnika Ghat is famous as the most sacred cremation ground in Hinduism, located in Varanasi on the banks of the Ganges River."
          },
                              {
            name: " Harichandra Ghat",
            image: "https://funeralgroundfinder.anthyesti.com/wp-content/uploads/2021/07/AF1QipMxtAPY6GmZQvuAPNk1r-RarhBgeu7c_tXqUv1Qs580-k-no.jpg",
            description: "Harishchandra Ghat is one of Varanasi's two primary cremation ghats, where Hindus believe cremation brings moksha (liberation from the cycle of rebirth)"
          },
                              {
            name: "Sayana Aarathi",
            image: "https://maaraclassictourtravels.com/uploads/domestic-package-images/21-05-2024_06-06-31_Varansi.jpg",
            description: "This Aarti symbolizes the night's rest of Baba Vishwanath and the people of Kashi have a special participation in this, in which Baba is put to sleep in a silver palanquin"
          },
                              {
            name: "Kaasi Vishvanatha Temple",
            image: "https://travelthrivehub.com/wp-content/uploads/2025/08/ganga_dwar_gateway_of_corridor_of_kashi_vishwanath_temple_varanasi_21-e1756190285628.webp",
            description: "The Kashi Vishwanath Temple is famous as one of the Twelve Jyotirlingas of Lord Shiva, a sacred site believed to grant liberation (moksha) from the cycle of life and deat"
          },

        ]
      },
            {
        day: "Day 2",
        title: "Kasi Dharshan",
        description: "Travel FromKasi to Prayagraj and  night stay at prayagraj hotel",
        image: "https://www.templepurohit.com/wp-content/uploads/2020/07/images-45.jpeg",
        places: [
          {
            name: " Ganga River Bath",
            image: "https://thumbs.dreamstime.com/b/holy-bath-ganga-river-24485175.jpg",
            description: "A Ganga River Bath in Kashi (Varanasi) is a deeply spiritual Hindu ritual, where devotees take a sacred dip in the Ganges River, believing it purifies the soul, washes away sins, and brings one closer to salvation"
          },
                    {
            name: " Kasi Vishalakshi Temple",
            image: "https://www.ghumindiaghum.com/blog/wp-content/uploads/2023/01/shri-kashi-vishwanath-temple-varanasi-tourism-entry-fee-1024x512.jpg",
            description: "The Vishalakshi Temple in Varanasi tells the story of Goddess Sati, whose ear ornaments (or eyes, according to some legends) fell at this sacred site, making it a Shakti Peeth"
          },
                              {
            name: " Kasi Annapurna Temple",
            image: "https://kashiyatra.in/wp-content/uploads/2024/03/annapurna-temple-varanasi.jpg",
            description: "The Annapoorneshwari Temple history is tied to the goddess of food, Annapurna, the avatar of Goddess Parvati, and is documented through legends, myths, and renovations spanning centuries"
          },
                              {
            name: "Kasi kala bhairava",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKvaPm92m6RaGwVBQTLMi6uUPPj-SGEU8lxRWf54fJn5WIJOJ2qv5nPkJOP9vXmHt095c&usqp=CAU",
            description: "Kashi Kala Bhairava refers to the deity Kala Bhairava, a fierce manifestation of Lord Shiva who serves as the guardian and chief officer of the sacred city of Varanasi (Kashi)"
          },
        ]
      },
                  {
        day: "Day 3",
        title: "Thiruveni Sangamam",
        description: "Travel from prayagraj to ayodhya stay at ayodhya",
        image: "https://travelsetu.com/apps/uploads/new_destinations_photos/destination/2024/01/05/e5c371fa9c1bbfb486c1a85f7364cd2f_1000x1000.png",
        places: [
          {
            name: "Thiruveni Sangamam (PRAYAGRAJ)",
            image: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTjV8e70ZaCFgeWPEDbWye46bLJNEzdZkQdyfqelpfs4yN52w2rn7D3pxseufy4bwgsZNO68Q",
            description: "The Triveni Sangam is the sacred confluence of the Ganges (Ganga), Yamuna, and the mythical Saraswati rivers in Prayagraj, Uttar Pradesh, India. Considered one of Hinduism's holiest sites"
          },
                    {
            name: "Akshayavat Tree at Pragraj",
            image: "https://indiano.travel/wp-content/uploads/2024/04/Akshayavat.jpg",
            description: "The Akshayavat tree in Prayagraj is a sacred and eternal banyan tree mentioned in ancient Hindu scriptures and legends, believed to have been present through all four Yugas"
          },
                              {
            name: "Bade Hamuman Temple",
            image: "https://images.herzindagi.info/image/2024/Apr/interesting-facts-about-shri-bade-hanuman-ji-mandir-located-in-prayagraj.jpg",
            description: "The Bade Hanuman Temple, also known as Lete Hanuman Ji Mandir, is a significant Hindu temple in Prayagraj, India, near the Triveni Sangam, known for its unique, enormous idol of Lord Hanuman in a reclining (leta hua) posture"
          },
        ]
      },
                  {
        day: "Day 4",
        title: "Ayodhya",
        description: "Visit historic temples and night stay at ayodhya",
        image: "https://s7ap1.scene7.com/is/image/incredibleindia/ram-janmaboomi-ayodhya-uttar%20pradesh-1?qlt=82&ts=1726649833165",
        places: [
          {
            name: "Ram Mandir",
            image: "https://volzero.com/img/news/88039_banner.jpg",
            description: "The Ram Mandir is a Hindu temple in Ayodhya, Uttar Pradesh, India, believed to be built on the birthplace of Lord Rama, the central deity of the Ramayana"
          },
                    {
            name: "Hanuman Garhi",
            image: "https://s7ap1.scene7.com/is/image/incredibleindia/2-hanuman-garhi-ayodhya-uttar-pradesh-attr-hero?qlt=82&ts=1726649712726",
            description: "Hanuman Garhi is a temple and fort complex in Ayodhya, India, dedicated to Lord Hanuman, believed to be the place where he resided to protect the city after Lord Rama's return"
          },
                              {
            name: "Kanak Bhawan",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5FojgA_SRySyBtpVhY47lBPvT6cdd04Pomg&s",
            description: "Kanak Bhawan is a famous Hindu temple in Ayodhya, Uttar Pradesh, dedicated to Lord Rama and Goddess Sita, housing golden-crowned idols of the deities"
          },
          {
            name: " Vijayraghav Mandir",
            image: "https://content.jdmagicbox.com/v2/comp/ayodhya/p4/9999p5278.5278.240124200930.i8p4/catalogue/shri-vijay-raghav-ji-mandir-ramkot-ayodhya-temples-ewFGFa7Y4H.jpg",
            description: "Vijayraghav Mandir is a historic Hindu temple located in Ayodhya, Uttar Pradesh, dedicated to Lord Vishnu and situated near the famous Ram Janmabhoomi site"
          },
          {
            name: "Ram Ki Paidi Ghat",
            image: "https://s7ap1.scene7.com/is/image/incredibleindia/3-ram-ki-paidi-ayodhya-uttar-pradesh-attr-about?qlt=82&ts=1726817990011",
            description: "Ram Ki Paidi is a series of ghats located along the banks of river Saryu in Ayodhya, which holds spiritual and religious significance for the devotees "
          },
           {
            name: "Guptar Ghat",
            image: "https://s7ap1.scene7.com/is/image/incredibleindia/1-guptar-ghat-ayodhya-uttar-pradesh-attr-hero?qlt=82&ts=1726649777685",
            description: "It is believed that this is a place where Lord Ram drowned himself during Jal Samadhi', to leave for his holy abode called the Vaikuntha"
          },
          
        ]
      },
      {
        day: "Day 5",
        title: "Ramakatha Museum",
        description: "Morning visit to ramakatha museum and then afternoon return to kualalumpur by flight",
        image: "https://i0.wp.com/www.tusktravel.com/blog/wp-content/uploads/2023/12/Ram-Katha-Museum-Ayodhya-Uttar-Pradesh.jpg?resize=1024%2C768&ssl=1",
        places: [
          {
            name: "RAMKATHA MUSEUM",
            image: "https://nowayodhya.com/wp-content/uploads/2020/08/WhatsApp-Image-2020-08-19-at-4.50.58-PM.jpeg",
            description: "The Ram Katha Museum in Ayodhya is an existing museum showcasing Ramayana-related artefacts, paintings, and sculptures"
          },
                    {
            name: "Return  from AYODHYA TO K.L",
            image: bkreturn1,
            description: "afternoon flight from ayodhya to kualalumpur"
          },
        ]
      },
    ]
  },
   3: {
    title: "(Maldieves)",
    description: "Explore the historic cities of Europe",
    longDescription: "This 10-day European adventure takes you through three iconic cities: Paris, Rome, and Barcelona. Experience world-famous landmarks, exquisite cuisine, and rich history as you travel through these magnificent destinations.",
    duration: "5 days",
    price: "",
    image:bkid3,
    inclusions: [
      "4 nights accommodation in twin sharing basis",
      "Daily breakfast",
      " Two International & Two Domestic air Tickets on Budget airlines Laggage20 Kg.",
      "Guided tours in each city",
      "Surface transport by A/C Tourist coach",
    ],
    
  },
  
  
};


// Modal component for displaying places
function PlacesModal({ day, isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>{day.day}: {day.title}</h2>
        <h3>Places to Visit</h3>
        <div className="places-grid">
          {day.places.map((place, index) => (
            <div key={index} className="place-card">
              <div className="place-image">
                <img src={place.image} alt={place.name} />
              </div>
              <div className="place-info">
                <h4>{place.name}</h4>
                <p>{place.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PackageDetail() {
  const { id } = useParams();
  const pkg = packageDetails[id];
  const [selectedDay, setSelectedDay] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const navigate = useNavigate();

    useEffect(() => {
    window.scrollTo(0, 0);
  }, []); // Empty dependency array means this runs once on mount

  const handlebutton = () => {
    navigate("/contact");
  }

  const openModal = (day) => {
    setSelectedDay(day);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedDay(null);
  };

  if (!pkg) {
    return (
      <div className="package-detail">
        <div className="container">
          <h2>Package not found</h2>
          <Link to="/" className="back-btn">Back to Packages</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="package-detail">
      <div className="container"> 
        <div className="detail-header">
          <h1>{pkg.title}</h1>
          <p className="package-description">{pkg.description}</p>
        </div>
        
        <div className="detail-content">
          <div className="detail-image">
            <img src={pkg.image} alt={pkg.title} />
          </div>
          
          <div className="detail-info">
            <div className="price-duration">
              <span className="duration">{pkg.duration}</span>
              <span className="price">{pkg.price}</span>
            </div>
            
            <div className="inclusions">
              <h3>What's Included</h3>
              <ul>
                {pkg.inclusions && pkg.inclusions.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
            
            <button 
            onClick={handlebutton}
            className="book-now-btn">Book Now</button>
          </div>
        </div>
        
        {/* {pkg.longDescription && (
          <div className="long-description">
            <h3>About This Tour</h3>
            <p>{pkg.longDescription}</p>
          </div>
        )} */}
        
        {pkg.itinerary && (
          <div className="itinerary">
            <h3>Place to visit</h3>
            <div className="days-grid">
              {pkg.itinerary.map((day, index) => (
                <div key={index} className="day-card">
                  <div className="day-image">
                    <img src={day.image} alt={day.title} />
                    <span className="day-number">{day.day}</span>
                  </div>
                  <div className="day-content">
                    <h4>{day.title}</h4>
                    <p>{day.description}</p>
                    <button 
                      className="view-places-btn"
                      onClick={() => openModal(day)}
                    >
                      View Places
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        
        <PlacesModal 
          day={selectedDay} 
          isOpen={modalOpen} 
          onClose={closeModal} 
        />
      </div>
    </div>
  );
}

export default PackageDetail;