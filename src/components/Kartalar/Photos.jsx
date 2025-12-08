import "./Photos.scss";
export const PhotosP = () => {
  const photos = [
    {
      id: 1,
      img1: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-07-29/v7EZI19OSbVEPuFg3F3xS5iRIjNAjnYsATd8HmHQKrMXvIU4RpwlKiISLVd8.jpg",
    },
    {
      img2: "https://olcha.uz/image/266x355/products/cdn_1/supplier/stores/1/2024-11-28/PK439EIN2oVAvX6ezVPJYOJF8X5v1kzGlRvGhIRy7Nwht9h7qbyRFx89dDVn.png",
    },
    {
      img3: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-07-29/OY5ohuZDkmuAxX40VGTlmr5cDP5HAR64EKCzNmOtXJqdA6rv9N7QkDmCghj9.jpg",
    },
    {
      img4: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-07-29/L7O3ewA0ayVVjHl0ZtukkDGBDpr2a0DiG9hb62v4QqfUBiEDWRDvBTQ6Foww.jpg",
    },
    {
      img5: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-07-29/97ckzjNsRYY2xIFDrv7C6SYqD84nq4iXBjwlg2ILGVVgjiOYkCcu0zuc793S.jpg",
    },
    {
      img6: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-07-29/iupANfMv7Z23H8WOmxokqdIP1xRaJpfex9wn7dBo6Rx7D0LNfJOo5umxEeHV.jpg",
    },
    {
      img7: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-04-23/ABacr2NI4l5hkxlswKgANn8aBCZ0oU1cvb8eYW4AX5GS7AxrmJP4NbSVYAyi.jpg",
    },
    {
      img8: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-07-29/aC7oCEK8puWMKfaKeSLXA1lYrhL4YzMZlielrLpFr7CEjHvtsg5GLto7Q4CS.jpg",
    },
    {
      img9: "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-07-29/pmb1oRujJ6jborxYlx6LMVTAey54qGYSQWrae3oUN9BKYccclwfX5MZkGkjj.jpg",
    },
    {
      img10:
        "https://olcha.uz/image/220x220/products/cdn_1/supplier/stores/1/2025-07-29/pmb1oRujJ6jborxYlx6LMVTAey54qGYSQWrae3oUN9BKYccclwfX5MZkGkjj.jpg",
    },
  ];
  return (
    <div>
      {photos.map((photo) => {
        <img src={photo.img1} alt="" />;
      })}
    </div>
  );
};
