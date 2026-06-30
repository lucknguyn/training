export interface Campus {
  id: number;
  name: string;
  address: string;
  district: string;
  image: string;
  isHeadquarters?: boolean;
}

export const campuses: Campus[] = [
  {
    id: 1,
    name: "Cơ sở 1",
    address: "Số nhà 62A, ngõ 59 Dương Khuê, Mai Dịch, Cầu Giấy, Hà Nội",
    district: "Cầu Giấy",
    image: "/images/campuses/campus-1.png"
  },
  {
    id: 2,
    name: "Cơ sở 2",
    address: "Tầng 3, số 3 Dương Quảng Hàm, Quan Hoa, Cầu Giấy, Hà Nội",
    district: "Cầu Giấy",
    image: "/images/campuses/campus-2.png"
  },
  {
    id: 3,
    name: "Cơ sở 3",
    address: "Tầng 2, 3 số 60 ngõ 41 Thái Hà, Đống Đa, Hà Nội",
    district: "Đống Đa",
    image: "/images/campuses/campus-3.png"
  },
  {
    id: 4,
    name: "Cơ sở 4",
    address: "Tầng 3, 4 số 50 ngõ 1 Ao Sen, Mộ Lao, Hà Đông, Hà Nội",
    district: "Hà Đông",
    image: "/images/campuses/campus-4.png"
  },
  {
    id: 5,
    name: "Cơ sở 5",
    address: "Tầng 1, số 18 ngõ 11 Thái Hà, Đống Đa, Hà Nội",
    district: "Đống Đa",
    image: "/images/campuses/campus-5.png"
  },
  {
    id: 6,
    name: "Cơ sở 6",
    address: "Tầng 5, số 233 Trần Quốc Hoàn, Cầu Giấy, Hà Nội",
    district: "Cầu Giấy",
    image: "/images/campuses/campus-6.png"
  },
  {
    id: 7,
    name: "Cơ sở 7",
    address: "Tầng 2, số 10 ngõ 2 Trần Vỹ, Cầu Giấy, Hà Nội (cạnh ga L Lê Đức Thọ)",
    district: "Cầu Giấy",
    image: "/images/campuses/campus-7.png"
  }
];
