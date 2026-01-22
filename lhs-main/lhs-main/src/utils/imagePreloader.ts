// Base URL for all images
const BASE_URL = "https://storage.googleapis.com/ai-studio-bucket-561921488967-us-west1/services/pitchmanlabs-ai-slideshow/version-7/Slides/Lime%20House%20School%20Website/";

// Priority 1: Critical banner images (load first - these are visible immediately)
const criticalBannerImages = [
  // Home page video poster / first visible images
  "LHS_Logo_nobg.png",
  // Most commonly visited page banners
  "About%20Us%20Banner%20Image.png",
  "admissions%20banner.png",
  "boardingheader.png",
  "Academics%20Banner.png",
  "Life%20at%20LHS%20Title.jpg",
];

// Priority 2: Other banner images (load second)
const otherBannerImages = [
  "academicexcellence.png",
  "Banner%20Image%20for%20Boarding.png",
  "Banner%20%20Image%20for%20ISS.png",
  "Banners%20Pathways%20to%20Prestigious%20University.png",
  "Boarding%20Life%20Title.jpg",
  "Boarding%20Options.JPEG",
  "Celebrating%20Achievement%20Title.jpg",
  "doe%20banner.png",
  "EA%20Title.jpg",
  "inspection.png",
  "International%20Admissions%20Title.jpg",
  "Meals%20Title.jpg",
  "music%20banner.png",
  "Our%20History%20Banner.png",
  "Our%20Mission%20Vision%20Title.JPG",
  "Pastoral%20Care%20Title.jpg",
  "primaryheader.png",
  "schoolpoliciesbook.png",
  "Senior%20School%20Banner%20Image.png",
  "sixthformheader.png",
  "smallclasses.png",
  "Sports%20Title.jpg",
  "Student%20Wellbeing%20Title.JPEG",
  "UK%20Admissions%20Title.jpg",
  "welcome.png",
  "Contact%20Banner.JPEG",
];

// Priority 3: Content images (load after banners, in background)
const contentImages = [
  // Home page
  "Home%20Discover.jpg",
  "Home%20Explore%20Our%20Campus.png",
  "Home%20Mission%20%26%20Vision.png",
  "Home%20Join%20Us.JPEG",
  "Summer%20Program%20Home%20Page.png",
  
  // Explore Campus
  "Explore%20our%20campus%20Primary.png",
  "Explore%20our%20campus%20Senior.png",
  "Explore%20Our%20Campus%206th%20Form.png",
  "Explore%20our%20campus%20Boarding.png",
  
  // About Us
  "About%20Us%20Our%20Aim.jpg",
  "About%20Us%20Accredited.jpg",
  "Accredation.png",
  "About%20Us%20Where%20every%20child.JPEG",
  "Stunning%20Location.png",
  
  // Academics
  "Academics%20Sections.jpg",
  "Academics%20Our%20Promise.jpg",
  "Academics%20Our%20Promise%201.jpg",
  
  // Primary School
  "Primary%20School%20Our%20Aim.JPG",
  "Primary%20School%20Curriculum%20Overview.JPG",
  "Primary%20School%20Moral%20%26%20Personal%20Education.jpg",
  "Primary%20School%20Assessment%20Progress.JPEG",
  "Primary%20School%20Why%20choose.jpg",
  "Primary%20School%20Additional%20Support.JPEG",
  "Primary%20School%20A%20Partnership.jpg",
  
  // Senior School
  "Senior%20School%20Academic%20Life.JPG",
  "Senior%20School%20Key%20Stage%203.jpg",
  "Senior%20School%20Key%20Stage%203%201st.JPEG",
  "Senior%20School%20Key%20Stage%204.JPG",
  "Senior%20School%20English%20EAL.JPEG",
  "Senior%20School%20PSHE.jpg",
  "Senior%20School%20Why%20choose.jpg",
  "English%20EAL.png",
  
  // Sixth Form
  "Academic%20Pathways%206th%20Form.png",
  "Sixth%20Form%20Academic%20Pathways.jpg",
  "Sixth%20Form%20Our%20USPs.jpg",
  "Sixth%20Form%20Our%20USPs%201.jpg",
  "Sixth%20Form%20why%20join%20lhs%201.jpg",
  "Sixth%20Form%20why%20join%20lhs%202.jpg",
  "Your%20Future%20Starts%20Here%206th%20Form.png",
  
  // Academic Results
  "Graph.png",
  "Results%20Success.JPG",
  "Beyond%20the%20Grades.png",
  "Results%20Beyond%20the%20grades.jpg",
  "AY2025.png",
  "AY%202024%20Lime%20House%20School%20Result.jpg",
  "AY%202023%20Lime%20House%20School%20Result.jpg",
  "AY%202025%20Lime%20House%20School%20Result.jpg",
  
  // University Destinations
  "University%20Preparation.jpg",
  "Logos%20University.png",
  "subjectdistribution.png",
  "global%20pathways%20life%20long%20impact.jpg",
  "University%20Destinations%20Our%20Approach.jpg",
  "University%20Destinations%202025.JPEG",
  "University%20Destinations%202024.jpg",
  "Top%20Universities.jpg",
  "University%20Destinations%20Recent%20Success.png",
  "University%20Destinations%20Global%20Pathways.JPEG",
  
  // SEN
  "SEN%20cath.png",
  "SEN%20pathways.jpg",
  "SEN%20Examination%20Access.JPEG",
  
  // Boarding
  "why%20board%20at%20LHS%201.png",
  "Boarding%20Flexible.jpg",
  "Boarding%20Options%202.jpg",
  "Boarding%20Options%20Title%201.jpg",
  "Boarding%20Options%20Choose.jpg",
  "Boarding%20Options%20Type.jpg",
  "Boarding%20Options%20Houses.jpg",
  "Boarding%20Life%20Title.JPEG",
  "Boarding%20Life%20A%20Day.jpeg",
  "Boarding%20Life%20Activities.jpg",
  "Boarding%20Life%20Activities.JPEG",
  "Boarding%20Life%20Home%20Team.jpeg",
  "Boarding%20Life%20Evening%20Program.JPEG",
  
  // Pastoral Care
  "Pastoral%20Care%20A%20Holistic.JPEG",
  "Pastoral%20Care%20Title.JPEG",
  "Pastoral%20Care%20Dedicated%20Support.JPEG",
  "Pastoral%20Care%20Building%20Character.JPG",
  
  // Meals
  "Meals%20Title.JPEG",
  "Meals%20Fresh.jpg",
  "Meals%20Special.jpg",
  "Meals%20Dining.jpg",
  "Meals%20Catering.JPG",
  
  // Admissions
  "How%20to%20apply.png",
  "Admissions%20Request%20Prospectus.jpg",
  "Admissions%20Book%20a%20Visit.jpg",
  "UK%20Admissions%20Application%20Process.jpg",
  "UK%20Admissions%20Enquire%20Now.JPEG",
  "International%20Admissions%20Fee.jpg",
  "International%20Admissions%20Application%20Process.JPG",
  
  // Life at LHS
  "Cocurricular.JPG",
  "residential%20life.png",
  "Life%20at%20LHS%20Discover%20more.jpg",
  
  // Sports
  "Sports%20Facilities.jpg",
  "Competitive%20Sports.JPEG",
  "community%20links.png",
  
  // Extracurricular
  "Gardening.JPEG",
  "Learning%20Beyond%20Classroom.JPG",
  "doe.jpg",
  
  // Music & Arts
  "Music%20Title%201.jpg",
  "Music%20Events.jpg",
  "Art%20Design.jpg",
  "Art%20and%20Design.jpg",
  "Drama%20%26%20Theater.JPEG",
  
  // Duke of Edinburgh
  "DOE%20Footer%20Image.jpeg",
  "DOE%20Title.jpg",
  "DOE%20Participation.jpeg",
  
  // Student Wellbeing
  "Mental%20WellBeing.JPEG",
  "Student%20Wellbeing%20Our%20Initiatives.jpg",
  
  // ISS (Summer School)
  "ISS%20Our%20Summer%20Programme.jpg",
  "ISS%20University%20Immersion.jpg",
  "ISS%20Boarding.JPEG",
  "ISS%20Pastoral%20care.JPEG",
  "ISS%20Cultural.jpg",
  "ISS%20Dates.jpg",
  "ISS%20Apply.jpg",
  "ISS%20Why%20choose%20LHS.JPEG",
  
  // History
  "Our%20History%201865.jpg",
  "1899%20History.png",
  "1947%20History.png",
  "1960%20History.png",
  "1977%20History.png",
  "1983%20History.png",
  "1998%20History.png",
  "OurHistory2024.png",
  "Our%20History%2019s%20era.jpg",
  "Our%20History%20New%20era.jpg",
  
  // Mission/Vision
  "Our%20Mission%20Vision%20ICE.jpg",
  "Compassion.png",
  "Excellence.png",
  
  // School Stories
  "Robotics.png",
  
  // Other
  "Head%20Teacher.jpg",
  "ourstaff.png",
  "Policies.jpg",
  "LHS%201.png",
  "LimeHouse%20School%20entrance.png",
];

// Video URL
const VIDEO_URL = BASE_URL + "LHS_Drone_Web_Compressed.mp4";

// Preload a single image with priority hint
const preloadImage = (src: string, priority: 'high' | 'low' = 'low'): Promise<void> => {
  return new Promise((resolve) => {
    const img = new Image();
    // Use fetchpriority for modern browsers
    if ('fetchPriority' in img) {
      (img as any).fetchPriority = priority;
    }
    img.onload = () => resolve();
    img.onerror = () => resolve(); // Don't block on errors
    img.src = src;
  });
};

// Preload video
const preloadVideo = (): void => {
  // Create a link element for preloading
  const existingLink = document.querySelector(`link[href="${VIDEO_URL}"]`);
  if (!existingLink) {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'video';
    link.href = VIDEO_URL;
    link.crossOrigin = 'anonymous';
    document.head.appendChild(link);
  }
};

// Preload images in batches to avoid overwhelming the browser
const preloadBatch = async (images: string[], batchSize: number = 6): Promise<void> => {
  for (let i = 0; i < images.length; i += batchSize) {
    const batch = images.slice(i, i + batchSize);
    await Promise.all(batch.map(img => preloadImage(BASE_URL + img, 'low')));
  }
};

// Main preload function - optimized with priorities
export const preloadHeroImagesProgressive = (): void => {
  // Step 1: Preload video immediately (it's on the home page hero)
  preloadVideo();
  
  // Step 2: Preload critical banner images with high priority (blocking)
  // These are loaded immediately and in parallel
  criticalBannerImages.forEach(img => {
    const image = new Image();
    if ('fetchPriority' in image) {
      (image as any).fetchPriority = 'high';
    }
    image.src = BASE_URL + img;
  });
  
  // Step 3: After a short delay, load other banners
  setTimeout(() => {
    otherBannerImages.forEach(img => {
      const image = new Image();
      image.src = BASE_URL + img;
    });
  }, 100);
  
  // Step 4: Load content images with idle callback (lowest priority)
  if ('requestIdleCallback' in window) {
    (window as any).requestIdleCallback(() => {
      // Load in small batches during idle time
      let index = 0;
      const loadNextBatch = () => {
        const batch = contentImages.slice(index, index + 4);
        if (batch.length === 0) return;
        
        batch.forEach(img => {
          const image = new Image();
          image.src = BASE_URL + img;
        });
        
        index += 4;
        
        // Schedule next batch during idle time
        if (index < contentImages.length) {
          (window as any).requestIdleCallback(loadNextBatch, { timeout: 2000 });
        }
      };
      loadNextBatch();
    }, { timeout: 1000 });
  } else {
    // Fallback for browsers without requestIdleCallback
    setTimeout(() => {
      contentImages.forEach(img => {
        const image = new Image();
        image.src = BASE_URL + img;
      });
    }, 500);
  }
};

// Preload all images (legacy function)
export const preloadHeroImages = async (): Promise<void> => {
  try {
    // First batch: critical banners
    await Promise.all(criticalBannerImages.map(img => preloadImage(BASE_URL + img, 'high')));
    // Second batch: other banners
    await preloadBatch(otherBannerImages, 6);
    // Third batch: content images
    await preloadBatch(contentImages, 6);
    console.log("All images preloaded successfully");
  } catch (error) {
    console.warn("Some images failed to preload:", error);
  }
};

// Preload specific page images on demand
export const preloadPageImages = (pageName: string): void => {
  const pageImageMap: Record<string, string[]> = {
    home: ["Home%20Discover.jpg", "Home%20Explore%20Our%20Campus.png", "Home%20Mission%20%26%20Vision.png"],
    about: ["About%20Us%20Our%20Aim.jpg", "About%20Us%20Accredited.jpg", "Stunning%20Location.png"],
    admissions: ["How%20to%20apply.png", "Admissions%20Request%20Prospectus.jpg"],
    boarding: ["why%20board%20at%20LHS%201.png", "Boarding%20Life%20A%20Day.jpeg"],
    academics: ["Academics%20Sections.jpg", "Academics%20Our%20Promise.jpg"],
  };
  
  const images = pageImageMap[pageName];
  if (images) {
    images.forEach(img => {
      const image = new Image();
      image.src = BASE_URL + img;
    });
  }
};

export default preloadHeroImages;
