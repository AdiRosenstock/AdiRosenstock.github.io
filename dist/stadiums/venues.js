// List order follows my notes, not the dates I visited. Photo and location sources appear in the credits.
const stadiumVisits = [
  {
    id: "fello-meza", name: "Estadio Fello Meza", city: "Cartago", country: "Costa Rica", lat: 9.85845, lon: -83.91891,
    source: "https://mapcarta.com/es/34906954", alias: "Estadio José Rafael “Fello” Meza", note: "Cartaginés",
    photo: {
      title: "Vista Aérea del Estadio José Rafael Fello Meza Ivancovich 2016 Oblicuo.jpg", author: "Cartago CR",
      source: "https://commons.wikimedia.org/wiki/File:Vista_A%C3%A9rea_del_Estadio_Jos%C3%A9_Rafael_Fello_Meza_Ivancovich_2016_Oblicuo.jpg",
      license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    }
  },
  {
    id: "nacional", name: "Estadio Nacional de Costa Rica", city: "San José", country: "Costa Rica", lat: 9.93677, lon: -84.1077,
    source: "https://mapcarta.com/es/34906964", alias: "La Sabana",
    photo: {
      title: "Estadio Nacional de Costa Rica, 2011.jpg", author: "MadriCR",
      source: "https://commons.wikimedia.org/wiki/File:Estadio_Nacional_de_Costa_Rica,_2011.jpg",
      license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    }
  },
  {
    id: "saprissa", name: "Estadio Ricardo Saprissa Aymá", city: "San Juan de Tibás", country: "Costa Rica", lat: 9.96557, lon: -84.07526,
    source: "https://mapcarta.com/es/34906978", alias: "Saprissa",
    photo: {
      title: "Ricardo Saprissa-Clasico 2020.jpg", author: "Jose David Murillo",
      source: "https://commons.wikimedia.org/wiki/File:Ricardo_Saprissa-Clasico_2020.jpg",
      license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    }
  },
  {
    id: "morera-soto", name: "Estadio Alejandro Morera Soto", city: "Alajuela", country: "Costa Rica", lat: 10.02181, lon: -84.20916,
    source: "https://mapcarta.com/es/34906904", alias: "Morera",
    photo: {
      title: "Estadio Morera Soto.jpg", author: "JuanJoséLP from Alajuela, Costa Rica",
      source: "https://commons.wikimedia.org/wiki/File:Estadio_Morera_Soto.jpg",
      license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0"
    }
  },
  {
    id: "colleya-fonseca", name: "Estadio Colleya Fonseca", city: "Guadalupe", country: "Costa Rica", lat: 9.94636, lon: -84.0569,
    source: "https://mapcarta.com/es/34906952", alias: "José Joaquín Coyella Fonseca",
    photo: {
      title: "Estadio Colleya Fonseca (Cancha).jpg", author: "Alofaga",
      source: "https://commons.wikimedia.org/wiki/File:Estadio_Colleya_Fonseca_(Cancha).jpg",
      license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0"
    }
  },
  {
    id: "rafael-bolanos", name: "Estadio Rafael Bolaños", city: "El Coyol, Alajuela", country: "Costa Rica", lat: 9.99607, lon: -84.24371,
    source: "https://mapcarta.com/es/N9763138951", alias: "Carmelita / Escorpiones", note: "Carmelita & Escorpiones",
    photo: {
      title: "Nuevo Estadio de Carmelita.jpg", author: "JuanJoséLP from Alajuela, Costa Rica",
      source: "https://commons.wikimedia.org/wiki/File:Nuevo_Estadio_de_Carmelita.jpg",
      license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0"
    }
  },
  {
    id: "ebal-rodriguez", name: "Estadio Ebal Rodríguez", city: "Guápiles", country: "Costa Rica", lat: 10.21143, lon: -83.78989,
    source: "https://mapcarta.com/es/34906932", alias: "Estadio Municipal Ebal Rodríguez Aguilar",
    photo: {
      title: "Estadio-ebal-rodriguez-aerea-stadium-source.jpg", author: "GatoCR84",
      source: "https://commons.wikimedia.org/wiki/File:Estadio-ebal-rodriguez-aerea-stadium-source.jpg",
      license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    }
  },
  {
    id: "juan-goban", name: "Estadio Juan Gobán Quirós", city: "Limón", country: "Costa Rica", lat: 9.9912, lon: -83.03325,
    source: "https://mapcarta.com/es/34906958",
    photo: {
      title: "Estadio Juan Gobán.jpg", author: "JuanJoséLP from Alajuela, Costa Rica",
      source: "https://commons.wikimedia.org/wiki/File:Estadio_Juan_Gob%C3%A1n.jpg",
      license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0"
    }
  },
  {
    id: "rosabal-cordero", name: "Estadio Eladio Rosabal Cordero", city: "Heredia", country: "Costa Rica", lat: 9.99952, lon: -84.12311,
    source: "https://mapcarta.com/es/34906928", alias: "Rosabal Cordero",
    photo: {
      title: "Estadio Eladio Rosabal Cordero.jpg", author: "Victor Quirós A",
      source: "https://commons.wikimedia.org/wiki/File:Estadio_Eladio_Rosabal_Cordero.jpg",
      license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0"
    }
  },
  {
    id: "lito-perez", name: "Estadio Lito Pérez", city: "Puntarenas", country: "Costa Rica", lat: 9.97641, lon: -84.83896,
    source: "https://mapcarta.com/es/34906962", alias: "Estadio Miguel Ángel “Lito” Pérez",
    photo: {
      title: "Estadio Miguel Lito Pérez.jpg", author: "7C7",
      source: "https://commons.wikimedia.org/wiki/File:Estadio_Miguel_Lito_P%C3%A9rez.jpg",
      license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    }
  },
  {
    id: "rohrmoser", name: "Estadio Ernesto Rohrmoser", city: "San José", country: "Costa Rica", lat: 9.94254, lon: -84.13042,
    source: "https://mapcarta.com/es/34906940", alias: "Pavas",
    photo: {
      title: "Estadio Ernesto Rohrmoser.jpg", author: "MisterX123",
      source: "https://commons.wikimedia.org/wiki/File:Estadio_Ernesto_Rohrmoser.jpg",
      license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    }
  },
  {
    id: "piedades", name: "Estadio Piedades de Santa Ana", city: "Santa Ana", country: "Costa Rica", lat: 9.93376, lon: -84.21851,
    source: "https://mapcarta.com/W590268794", alias: "Estadio de Piedades",
    photo: {
      title: "Estadio de Piedades.jpg", author: "Periodista82",
      source: "https://commons.wikimedia.org/wiki/File:Estadio_de_Piedades.jpg",
      license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0"
    }
  },
  {
    id: "allen-riggioni", name: "Estadio Allen Riggioni Suárez", city: "Grecia", country: "Costa Rica", lat: 10.07631, lon: -84.30969,
    source: "https://mapcarta.com/es/W724443421",
    photo: {
      title: "Estadio Allen Riggioni - Nov. 2017.jpg", author: "JuanJoséLP from Alajuela, Costa Rica",
      source: "https://commons.wikimedia.org/wiki/File:Estadio_Allen_Riggioni_-_Nov._2017.jpg",
      license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0"
    }
  },
  {
    id: "cuty-monge", name: "Estadio Cuty Monge", city: "Desamparados", country: "Costa Rica", lat: 9.88967, lon: -84.04926,
    source: "https://mapcarta.com/es/W64624795", alias: "Estadio Jorge Hernán “Cuty” Monge",
    photo: {
      title: "Estadio-cuty-monge-aerea-stadium-source.jpg", author: "GatoCR84",
      source: "https://commons.wikimedia.org/wiki/File:Estadio-cuty-monge-aerea-stadium-source.jpg",
      license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    }
  },
  {
    id: "nicolas-masis", name: "Estadio Nicolás Masís", city: "Escazú", country: "Costa Rica", lat: 9.91336, lon: -84.13782,
    source: "https://mapcarta.com/es/34906966", alias: "Estadio Nicolás Masís Quesada",
    photo: {
      title: "Estadio Nicolás Masís.jpg", author: "7C7",
      source: "https://commons.wikimedia.org/wiki/File:Estadio_Nicol%C3%A1s_Mas%C3%ADs.jpg",
      license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    }
  },
  {
    id: "polideportivo-belen", name: "Polideportivo de Belén", city: "San Antonio de Belén", country: "Costa Rica", lat: 9.97704, lon: -84.19278,
    source: "https://mapcarta.com/es/W930847649",
    photo: {
      title: "Polideportivo de Belén.jpg", author: "Victor Quirós A",
      source: "https://commons.wikimedia.org/wiki/File:Polideportivo_de_Bel%C3%A9n.jpg",
      license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0"
    }
  },
  {
    id: "el-labrador", name: "Estadio Municipal El Labrador", city: "San Isidro de Coronado", country: "Costa Rica", lat: 9.97299, lon: -84.00703,
    source: "https://mapcarta.com/es/34906926", alias: "Vázquez de Coronado",
    photo: {
      title: "Estadio Municipal El Labrador.jpg", author: "7C7",
      source: "https://commons.wikimedia.org/wiki/File:Estadio_Municipal_El_Labrador.jpg",
      license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    }
  },
  {
    id: "camp-nou", name: "Camp Nou", city: "Barcelona", country: "Spain", lat: 41.3808, lon: 2.1228,
    source: "https://en.wikipedia.org/wiki/Camp_Nou", note: "FC Barcelona",
    photo: {
      title: "Barcelona vs Inter 2019 4.jpg", author: "kallerna",
      source: "https://commons.wikimedia.org/wiki/File:Barcelona_vs_Inter_2019_4.jpg",
      license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    }
  },
  {
    id: "bernabeu", name: "Santiago Bernabéu", city: "Madrid", country: "Spain", lat: 40.45306, lon: -3.68835,
    source: "https://en.wikipedia.org/wiki/Santiago_Bernab%C3%A9u_Stadium",
    photo: {
      title: "Estadio Santiago Bernabéu - Real Madrid-Real Sociedad.jpg", author: "Badefa",
      source: "https://commons.wikimedia.org/wiki/File:Estadio_Santiago_Bernab%C3%A9u_-_Real_Madrid-Real_Sociedad.jpg",
      license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en"
    }
  },
  {
    id: "vicente-calderon", name: "Vicente Calderón", city: "Madrid", country: "Spain", lat: 40.401719, lon: -3.720606,
    source: "https://en.wikipedia.org/wiki/Vicente_Calder%C3%B3n_Stadium",
    photo: {
      title: "Aprobado el nuevo ámbito Mahou-Calderón (01).jpg", author: "Diario de Madrid",
      source: "https://commons.wikimedia.org/wiki/File:Aprobado_el_nuevo_%C3%A1mbito_Mahou-Calder%C3%B3n_(01).jpg",
      license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0"
    }
  },
  {
    id: "olimpico", name: "Stadio Olimpico", city: "Rome", country: "Italy", lat: 41.93389, lon: 12.45472,
    source: "https://en.wikipedia.org/wiki/Stadio_Olimpico", alias: "Roma",
    photo: {
      title: "Stadio Olimpico 2024.jpg", author: "Messapi, cropped by Blackcat",
      source: "https://commons.wikimedia.org/wiki/File:Stadio_Olimpico_2024.jpg",
      license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    }
  },
  {
    id: "sinigaglia", name: "Stadio Giuseppe Sinigaglia", city: "Como", country: "Italy", lat: 45.81389, lon: 9.07222,
    source: "https://en.wikipedia.org/wiki/Stadio_Giuseppe_Sinigaglia",
    photo: {
      title: "Stadio Sinigaglia Como 16-07-2025.jpg", author: "Vale93b",
      source: "https://commons.wikimedia.org/wiki/File:Stadio_Sinigaglia_Como_16-07-2025.jpg",
      license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    }
  },
  {
    id: "stamford-bridge", name: "Stamford Bridge", city: "London", country: "England", lat: 51.481667, lon: -0.191111,
    source: "https://en.wikipedia.org/wiki/Stamford_Bridge_(stadium)",
    photo: {
      title: "London Stamford Bridge.jpg", author: "Arne Müseler / arne-mueseler.com",
      source: "https://commons.wikimedia.org/wiki/File:London_Stamford_Bridge.jpg",
      license: "CC BY-SA 3.0 de", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en"
    }
  },
  {
    id: "tottenham", name: "Tottenham Hotspur Stadium", city: "London", country: "England", lat: 51.6044, lon: -0.0664,
    source: "https://en.wikipedia.org/wiki/Tottenham_Hotspur_Stadium",
    photo: {
      title: "London Tottenham Hotspur Stadium.jpg", author: "Arne Müseler / arne-mueseler.com",
      source: "https://commons.wikimedia.org/wiki/File:London_Tottenham_Hotspur_Stadium.jpg",
      license: "CC BY-SA 3.0 de", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en"
    }
  },
  {
    id: "olympiastadion", name: "Olympiastadion", city: "Berlin", country: "Germany", lat: 52.514722, lon: 13.239444,
    source: "https://en.wikipedia.org/wiki/Olympiastadion_(Berlin)",
    photo: {
      title: "Olympiastadion Berlin, 2023.jpg", author: "Minderbinder",
      source: "https://commons.wikimedia.org/wiki/File:Olympiastadion_Berlin,_2023.jpg",
      license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    }
  },
  {
    id: "la-coliseum", name: "Los Angeles Memorial Coliseum", city: "Los Angeles", country: "United States", lat: 34.01417, lon: -118.28778,
    source: "https://en.wikipedia.org/wiki/Los_Angeles_Memorial_Coliseum", alias: "LA Coliseum", match: "Real Madrid vs. Manchester City", matchSource: "https://www.lagalaxy.com/news/la-galaxy-partner-relevent-host-manchester-city-real-madrid-match-july-26", matchDate: "2017-07-26",
    photo: {
      title: "LA Coliseum Dec 23 2022.jpg", author: "CanonStarGal",
      source: "https://commons.wikimedia.org/wiki/File:LA_Coliseum_Dec_23_2022.jpg",
      license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    }
  },
  {
    id: "levis", name: "Levi’s Stadium", city: "Santa Clara", country: "United States", lat: 37.403263, lon: -121.969688,
    source: "https://en.wikipedia.org/wiki/Levi%27s_Stadium", match: "Real Madrid vs. Manchester United", matchSource: "https://levisstadium.com/event/2017-07-23-real-madrid-cf-vs-manchester-united-fc/", matchDate: "2017-07-23", locationSource: "https://www.latlong.net/place/levi-s-stadium-home-of-the-san-francisco-49ers-34218.html",
    photo: {
      title: "Levis Stadium interior 03 dllu.jpg", author: "Daniel Lu (dllu)",
      source: "https://commons.wikimedia.org/wiki/File:Levis_Stadium_interior_03_dllu.jpg",
      license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    }
  },
  {
    id: "athens-olympic", name: "Athens Olympic Stadium", city: "Athens", country: "Greece", lat: 38.036068, lon: 23.7876,
    source: "https://en.wikipedia.org/wiki/Olympic_Stadium_(Athens)", alias: "OAKA",
    photo: {
      title: "Panathinaikos Inter CL2008 09 b.jpg", author: "Sportingn",
      source: "https://commons.wikimedia.org/wiki/File:Panathinaikos_Inter_CL2008_09_b.jpg",
      license: "Public domain", licenseUrl: "https://commons.wikimedia.org/wiki/File:Panathinaikos_Inter_CL2008_09_b.jpg#Licensing"
    }
  },
  {
    id: "luz", name: "Estádio da Luz", city: "Lisbon", country: "Portugal", lat: 38.7527, lon: -9.1847,
    source: "https://en.wikipedia.org/wiki/Est%C3%A1dio_da_Luz", alias: "Benfica", note: "Benfica",
    photo: {
      title: "Estadio da Luz 2012.jpg", author: "Florent Dusonchet",
      source: "https://commons.wikimedia.org/wiki/File:Estadio_da_Luz_2012.jpg",
      license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0"
    }
  },
  {
    id: "nizhny-novgorod", name: "Nizhny Novgorod Stadium", city: "Nizhny Novgorod", country: "Russia", lat: 56.3375, lon: 43.96333,
    source: "https://en.wikipedia.org/wiki/Nizhny_Novgorod_Stadium",
    photo: {
      title: "Nizhny Novgorod Stadium (06 May 2018).jpg", author: "Bestalex",
      source: "https://commons.wikimedia.org/wiki/File:Nizhny_Novgorod_Stadium_(06_May_2018).jpg",
      license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    }
  },
  {
    id: "samara", name: "Samara Arena", city: "Samara", country: "Russia", lat: 53.27778, lon: 50.23722,
    source: "https://en.wikipedia.org/wiki/Samara_Arena", alias: "Cosmos Arena",
    photo: {
      title: "Sweden-England.jpg", author: "Satory2001",
      source: "https://commons.wikimedia.org/wiki/File:Sweden-England.jpg",
      license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    }
  },
  {
    id: "saint-petersburg", name: "Saint Petersburg Stadium", city: "Saint Petersburg", country: "Russia", lat: 59.973, lon: 30.2205,
    source: "https://en.wikipedia.org/wiki/Krestovsky_Stadium", alias: "Krestovsky Stadium St. Petersburg",
    photo: {
      title: "RUS-2016-Aerial-SPB-Krestovsky Stadium 01.jpg", author: "Godot13",
      source: "https://commons.wikimedia.org/wiki/File:RUS-2016-Aerial-SPB-Krestovsky_Stadium_01.jpg",
      license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    }
  },
  {
    id: "education-city", name: "Education City Stadium", city: "Al Rayyan", country: "Qatar", lat: 25.3108, lon: 51.4244,
    source: "https://en.wikipedia.org/wiki/Education_City_Stadium",
    photo: {
      title: "Education city stadium 2022.jpg", author: "Mohammed Sardar/Kushared",
      source: "https://commons.wikimedia.org/wiki/File:Education_city_stadium_2022.jpg",
      license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    }
  },
  {
    id: "al-thumama", name: "Al Thumama Stadium", city: "Doha", country: "Qatar", lat: 25.235278, lon: 51.532182,
    source: "https://en.wikipedia.org/wiki/Al_Thumama_Stadium",
    photo: {
      title: "2022 FIFA World Cup at Al Thumama Stadium.jpg", author: "Adnen1985",
      source: "https://commons.wikimedia.org/wiki/File:2022_FIFA_World_Cup_at_Al_Thumama_Stadium.jpg",
      license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    }
  },
  {
    id: "stadium-974", name: "Stadium 974", city: "Doha", country: "Qatar", lat: 25.28882, lon: 51.5664,
    source: "https://en.wikipedia.org/wiki/Stadium_974", alias: "Ras Abu Aboud Stadium", locationSource: "https://mapcarta.com/W984031641",
    photo: {
      title: "Stadium 974 exterior.jpg", author: "Adnen1985",
      source: "https://en.wikipedia.org/wiki/File:Stadium_974_exterior.jpg",
      license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
    }
  },
  {
    id: "ahmad-bin-ali", name: "Ahmad bin Ali Stadium", city: "Al Rayyan", country: "Qatar", lat: 25.32964, lon: 51.342273,
    source: "https://en.wikipedia.org/wiki/Ahmad_bin_Ali_Stadium", alias: "Ahmed Bin Ali",
    photo: {
      title: "2022 FIFA World Cup United States 1–1 Wales - (39).jpg", author: "Hossein Zohrevand / Tasnim News Agency",
      source: "https://commons.wikimedia.org/wiki/File:2022_FIFA_World_Cup_United_States_1%E2%80%931_Wales_-_(39).jpg",
      license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0"
    }
  },
  {
    id: "al-janoub", name: "Al Janoub Stadium", city: "Al Wakrah", country: "Qatar", lat: 25.15972, lon: 51.57417,
    source: "https://en.wikipedia.org/wiki/Al_Janoub_Stadium", alias: "Al Wakrah Al-Whakra",
    photo: {
      title: "28 10 2019 Visita ao estádio de futebol Al Janoub (48977931076).jpg", author: "Valdenio Vieira / Palácio do Planalto",
      source: "https://commons.wikimedia.org/wiki/File:28_10_2019_Visita_ao_est%C3%A1dio_de_futebol_Al_Janoub_(48977931076).jpg",
      license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0"
    }
  },
  {
    id: "al-bayt", name: "Al Bayt Stadium", city: "Al Khor", country: "Qatar", lat: 25.65222, lon: 51.48778,
    source: "https://en.wikipedia.org/wiki/Al_Bayt_Stadium",
    photo: {
      title: "Al Bayt Stadium.jpg", author: "Kabhi2011",
      source: "https://commons.wikimedia.org/wiki/File:Al_Bayt_Stadium.jpg",
      license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    }
  },
  {
    id: "bombonera", name: "La Bombonera", city: "Buenos Aires", country: "Argentina", lat: -34.63565, lon: -58.36465,
    source: "https://en.wikipedia.org/wiki/La_Bombonera", alias: "Estadio Alberto J. Armando",
    photo: {
      title: "Vista aérea del Estadio Alberto J. Armando \"La Bombonera\" 01.jpg", author: "ProtoplasmaKid",
      source: "https://commons.wikimedia.org/wiki/File:Vista_a%C3%A9rea_del_Estadio_Alberto_J._Armando_%22La_Bombonera%22_01.jpg",
      license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    }
  },
  {
    id: "akron", name: "Estadio Akron", city: "Zapopan, Guadalajara", country: "Mexico", lat: 20.68167, lon: -103.46278,
    source: "https://en.wikipedia.org/wiki/Estadio_Akron", alias: "Guadalajara", note: "Chivas de Guadalajara",
    photo: {
      title: "Estadio Akron 02-07-2022 cabecera sur lado derecho (3).jpg", author: "Alejan98",
      source: "https://commons.wikimedia.org/wiki/File:Estadio_Akron_02-07-2022_cabecera_sur_lado_derecho_(3).jpg",
      license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en"
    }
  },
  {
    id: "olimpico-universitario", name: "Estadio Olímpico Universitario", city: "Mexico City", country: "Mexico", lat: 19.33194, lon: -99.19222,
    source: "https://en.wikipedia.org/wiki/Estadio_Ol%C3%ADmpico_Universitario", alias: "Pumas", note: "Pumas UNAM",
    photo: {
      title: "Estadio Olímpico Universitario - 2026 - 04.jpg", author: "ProtoplasmaKid",
      source: "https://commons.wikimedia.org/wiki/File:Estadio_Ol%C3%ADmpico_Universitario_-_2026_-_04.jpg",
      license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0"
    }
  },
  {
    id: "rommel-fernandez", name: "Estadio Rommel Fernández", city: "Panama City", country: "Panama", lat: 9.03583, lon: -79.46944,
    source: "https://en.wikipedia.org/wiki/Estadio_Rommel_Fern%C3%A1ndez",
    photo: {
      title: "Estadio Rommel Fernández al atardecer 2021.jpg", author: "123Hollic",
      source: "https://commons.wikimedia.org/wiki/File:Estadio_Rommel_Fern%C3%A1ndez_al_atardecer_2021.jpg",
      license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    }
  },
  {
    id: "teddy", name: "Teddy Kollek Stadium", city: "Jerusalem", country: "Israel", lat: 31.751167, lon: 35.190617,
    source: "https://en.wikipedia.org/wiki/Teddy_Stadium", alias: "Teddy Stadium",
    photo: {
      title: "TeddyStadiumJerusalemِApr172023 03.jpg", author: "Hagai Agmon-Snir",
      source: "https://commons.wikimedia.org/wiki/File:TeddyStadiumJerusalem%D9%90Apr172023_03.jpg",
      license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0"
    }
  }
];
