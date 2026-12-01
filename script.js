const API_KEY = "58933236-8e8178b27f3845a8223cd28ba";
const BASE_URL = "https://pixabay.com/api/";
axios.defaults.baseURL = BASE_URL


const form = document.querySelector("#search-form");
const pictureContainer = document.querySelector(".gallery");

const PER_PAGE = 12;

let query = "";
let page = 1;
let isLoading = false;

const fetchImages = async () => {
  const resp = await axios.get("", {
    params: {
      q: query,
      page: page,
      per_page: PER_PAGE,
      orientation: "horizontal",
      image_type: "photo",
      key: API_KEY,
    },
  });
  return resp.data
}

const createPicturesMarkup = (pictures) =>{

const markup = pictures.map((img)=>{
    return `<div class="photo-card">
  <img src=${img.webformatURL} alt=${img.tags} />
    <p class="stats-item">
      <i class="material-icons">thumb_up</i>
      ${img.likes}
    </p>
    <p class="stats-item">
      <i class="material-icons">visibility</i>
      ${img.views}
    </p>
    <p class="stats-item">
      <i class="material-icons">comment</i>
      ${img.comments}
    </p>
    <p class="stats-item">
      <i class="material-icons">cloud_download</i>
      ${img.downloads}
    </p>
  </div>
</div>
  <div class="stats">`  
}).join("")

pictureContainer.insertAdjacentHTML("beforeend",markup)
}