import type { AutocompleteOption } from "@/features/form/components/controllers/base/Autocomplete";
import { wait } from "@/utils/wait";

const states = [
  {
    label: "New South Wales",
    value: "NSW",
    cities: [
      {
        label: "Sydney",
        value: "sydney",
      },
      {
        label: "Newcastle",
        value: "newcastle",
      },
      {
        label: "Wollongong",
        value: "wollongong",
      },
      {
        label: "Central Coast",
        value: "central-coast",
      },
      {
        label: "Maitland",
        value: "maitland",
      },
      {
        label: "Wagga Wagga",
        value: "wagga-wagga",
      },
      {
        label: "Albury",
        value: "albury",
      },
      {
        label: "Tamworth",
        value: "tamworth",
      },
      {
        label: "Dubbo",
        value: "dubbo",
      },
      {
        label: "Bathurst",
        value: "bathurst",
      },
    ],
  },
  {
    label: "Victoria",
    value: "VIC",
    cities: [
      {
        label: "Melbourne",
        value: "melbourne",
      },
      {
        label: "Geelong",
        value: "geelong",
      },
      {
        label: "Ballarat",
        value: "ballarat",
      },
      {
        label: "Bendigo",
        value: "bendigo",
      },
      {
        label: "Shepparton",
        value: "shepparton",
      },
      {
        label: "Mildura",
        value: "mildura",
      },
      {
        label: "Wodonga",
        value: "wodonga",
      },
      {
        label: "Warrnambool",
        value: "warrnambool",
      },
      {
        label: "Traralgon",
        value: "traralgon",
      },
      {
        label: "Frankston",
        value: "frankston",
      },
    ],
  },
  {
    label: "Queensland",
    value: "QLD",
    cities: [
      {
        label: "Brisbane",
        value: "brisbane",
      },
      {
        label: "Gold Coast",
        value: "gold-coast",
      },
      {
        label: "Sunshine Coast",
        value: "sunshine-coast",
      },
      {
        label: "Townsville",
        value: "townsville",
      },
      {
        label: "Cairns",
        value: "cairns",
      },
      {
        label: "Toowoomba",
        value: "toowoomba",
      },
      {
        label: "Mackay",
        value: "mackay",
      },
      {
        label: "Rockhampton",
        value: "rockhampton",
      },
      {
        label: "Bundaberg",
        value: "bundaberg",
      },
      {
        label: "Hervey Bay",
        value: "hervey-bay",
      },
    ],
  },
  {
    label: "South Australia",
    value: "SA",
    cities: [
      {
        label: "Adelaide",
        value: "adelaide",
      },
      {
        label: "Mount Gambier",
        value: "mount-gambier",
      },
      {
        label: "Whyalla",
        value: "whyalla",
      },
      {
        label: "Murray Bridge",
        value: "murray-bridge",
      },
      {
        label: "Port Augusta",
        value: "port-augusta",
      },
      {
        label: "Port Pirie",
        value: "port-pirie",
      },
      {
        label: "Victor Harbor",
        value: "victor-harbor",
      },
      {
        label: "Port Lincoln",
        value: "port-lincoln",
      },
      {
        label: "Gawler",
        value: "gawler",
      },
      {
        label: "Mount Barker",
        value: "mount-barker",
      },
    ],
  },
  {
    label: "Western Australia",
    value: "WA",
    cities: [
      {
        label: "Perth",
        value: "perth",
      },
      {
        label: "Mandurah",
        value: "mandurah",
      },
      {
        label: "Bunbury",
        value: "bunbury",
      },
      {
        label: "Geraldton",
        value: "geraldton",
      },
      {
        label: "Kalgoorlie",
        value: "kalgoorlie",
      },
      {
        label: "Albany",
        value: "albany",
      },
      {
        label: "Broome",
        value: "broome",
      },
      {
        label: "Karratha",
        value: "karratha",
      },
      {
        label: "Rockingham",
        value: "rockingham",
      },
      {
        label: "Port Hedland",
        value: "port-hedland",
      },
    ],
  },
  {
    label: "Tasmania",
    value: "TAS",
    cities: [
      {
        label: "Hobart",
        value: "hobart",
      },
      {
        label: "Launceston",
        value: "launceston",
      },
      {
        label: "Devonport",
        value: "devonport",
      },
      {
        label: "Burnie",
        value: "burnie",
      },
      {
        label: "Ulverstone",
        value: "ulverstone",
      },
      {
        label: "Queenstown",
        value: "queenstown",
      },
      {
        label: "St Helens",
        value: "st-helens",
      },
      {
        label: "Sorell",
        value: "sorell",
      },
      {
        label: "Kingston",
        value: "kingston",
      },
      {
        label: "New Norfolk",
        value: "new-norfolk",
      },
    ],
  },
  {
    label: "Northern Territory",
    value: "NT",
    cities: [
      {
        label: "Darwin",
        value: "darwin",
      },
      {
        label: "Alice Springs",
        value: "alice-springs",
      },
      {
        label: "Palmerston",
        value: "palmerston",
      },
      {
        label: "Katherine",
        value: "katherine",
      },
      {
        label: "Nhulunbuy",
        value: "nhulunbuy",
      },
      {
        label: "Tennant Creek",
        value: "tennant-creek",
      },
      {
        label: "Jabiru",
        value: "jabiru",
      },
      {
        label: "Yulara",
        value: "yulara",
      },
      {
        label: "Batchelor",
        value: "batchelor",
      },
      {
        label: "Alyangula",
        value: "alyangula",
      },
    ],
  },
  {
    label: "Australian Capital Territory",
    value: "ACT",
    cities: [
      {
        label: "Canberra",
        value: "canberra",
      },
      {
        label: "Belconnen",
        value: "belconnen",
      },
      {
        label: "Tuggeranong",
        value: "tuggeranong",
      },
      {
        label: "Woden Valley",
        value: "woden-valley",
      },
      {
        label: "Gungahlin",
        value: "gungahlin",
      },
      {
        label: "Queanbeyan",
        value: "queanbeyan",
      },
      {
        label: "Weston Creek",
        value: "weston-creek",
      },
      {
        label: "Bruce",
        value: "bruce",
      },
      {
        label: "Fyshwick",
        value: "fyshwick",
      },
      {
        label: "Hall",
        value: "hall",
      },
    ],
  },
];

const getStates = async (): Promise<AutocompleteOption[]> => {
  await wait();
  return states.map((item) => ({
    label: item.label,
    value: item.value,
  }));
};

const getCities = async (state: string): Promise<AutocompleteOption[]> => {
  await wait();
  return (
    states
      .find((item) => item.value === state)
      ?.cities.map((item) => ({
        label: item.label,
        value: item.value,
      })) ?? []
  );
};

export { getStates, getCities };
