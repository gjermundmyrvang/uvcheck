export type Coord = {
  lat: number;
  long: number;
};

export type UV = {
  current: number;
  currentDate: Date;
  peak: number;
  peakTime: Date;
};

type WeatherDetails = {
  ultraviolet_index_clear_sky: number;
};

export type WeatherEntry = {
  time: string;
  data: {
    instant: {
      details: WeatherDetails;
    };
  };
};
