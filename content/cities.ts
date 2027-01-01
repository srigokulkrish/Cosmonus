/** Where the products are open. StayOnMap's list is its own city table (backend/src/config/cities.js); Happenous's is the twenty on happenous.com. */
export type City = [name: string, lat: number, lng: number];

export const stayonmapCities: { state: string; cities: City[] }[] = [
  { state: "Tamil Nadu", cities: [["Chennai", 13.0827, 80.2707], ["Coimbatore", 11.0168, 76.9558], ["Madurai", 9.9252, 78.1198], ["Tiruchirappalli", 10.7905, 78.7047], ["Salem", 11.6643, 78.146], ["Tiruppur", 11.1085, 77.3411], ["Erode", 11.341, 77.7172], ["Vellore", 12.9165, 79.1325], ["Tirunelveli", 8.7139, 77.7567], ["Thoothukudi", 8.7642, 78.1348], ["Hosur", 12.7409, 77.8253]] },
  { state: "Karnataka", cities: [["Bengaluru", 12.9716, 77.5946], ["Mysuru", 12.2958, 76.6394], ["Mangaluru", 12.9141, 74.856], ["Hubballi-Dharwad", 15.3647, 75.124], ["Belagavi", 15.8497, 74.4977], ["Davanagere", 14.4644, 75.9218], ["Ballari", 15.1394, 76.9214], ["Shivamogga", 13.9299, 75.5681], ["Tumakuru", 13.3379, 77.1173], ["Udupi", 13.3409, 74.7421]] },
  { state: "Maharashtra", cities: [["Mumbai", 19.076, 72.8777], ["Pune", 18.5204, 73.8567], ["Nagpur", 21.1458, 79.0882], ["Nashik", 19.9975, 73.7898], ["Chhatrapati Sambhajinagar", 19.8762, 75.3433], ["Solapur", 17.6599, 75.9064], ["Kolhapur", 16.705, 74.2433], ["Amravati", 20.932, 77.7523]] },
  { state: "Gujarat", cities: [["Ahmedabad", 23.0225, 72.5714], ["Surat", 21.1702, 72.8311], ["Vadodara", 22.3072, 73.1812], ["Rajkot", 22.3039, 70.8022], ["Bhavnagar", 21.7645, 72.1519], ["Jamnagar", 22.4707, 70.0577], ["Junagadh", 21.5222, 70.4579], ["Anand", 22.5645, 72.9289]] },
  { state: "Telangana", cities: [["Hyderabad", 17.385, 78.4867], ["Warangal", 17.9689, 79.5941], ["Nizamabad", 18.6725, 78.0941], ["Karimnagar", 18.4386, 79.1288], ["Khammam", 17.2473, 80.1514]] },
  { state: "West Bengal", cities: [["Kolkata", 22.5726, 88.3639], ["Siliguri", 26.7271, 88.3953], ["Durgapur", 23.5204, 87.3119], ["Asansol", 23.6889, 86.9661]] },
  { state: "Delhi", cities: [["Delhi", 28.6139, 77.209]] },
];

export const happenousCities: City[] = [["Chennai", 13.0827, 80.2707], ["Bengaluru", 12.9716, 77.5946], ["Mumbai", 19.076, 72.8777], ["Delhi NCR", 28.6139, 77.209], ["Hyderabad", 17.385, 78.4867], ["Pondicherry", 11.9416, 79.8083], ["Pune", 18.5204, 73.8567], ["Kolkata", 22.5726, 88.3639], ["Ahmedabad", 23.0225, 72.5714], ["Jaipur", 26.9124, 75.7873], ["Kochi", 9.9312, 76.2673], ["Coimbatore", 11.0168, 76.9558], ["Chandigarh", 30.7333, 76.7794], ["Lucknow", 26.8467, 80.9462], ["Indore", 22.7196, 75.8577], ["Goa", 15.4909, 73.8278], ["Surat", 21.1702, 72.8311], ["Nagpur", 21.1458, 79.0882], ["Bhubaneswar", 20.2961, 85.8245], ["Guwahati", 26.1445, 91.7362]];
