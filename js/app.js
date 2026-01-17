class Gallery {
  constructor() {
    this.images = [];
    this.allImages = [];
    this.itemsPerPage = 8;
    this.currentPage = 1;
    this.filteredImages = [];
  }/*get the images for the current page*/
  getpageimages() {
    const start = (this.currentPage - 1) * this.itemsPerPage;// calculate the start index meaning the first image of the page
    const end = start + this.itemsPerPage;//calculate the end index
    return this.filteredImages.slice(start, end);//return the images for the current page
  }
}
const gallery = new Gallery();

function loadPage() {
  $.ajax({
    url: `data/page-1.json`,
    method: 'GET',
    success: function (data) {
      gallery.allImages = data;
      gallery.filteredImages = data;
      renderKeywords();
      renderGallery();
    },
    error: function (error) {
      console.error('Error:', error);
    }
  });
  $.ajax({
    url: `data/page-2.json`,
    method: 'GET',
    success: function (data) {
      gallery.allImages = [...gallery.allImages, ...data];
      gallery.filteredImages = [...gallery.filteredImages, ...data];
      renderGallery();
    },
  });

}

function renderKeywords() {
  const uniqueKeywords = [...new Set(gallery.allImages.map(item => item.keyword))];//get the unique keywords from the allImages array by
  const dropdown = $('.filter-dropdown');
  const dropdownMobile = $('.filter-dropdown-mobile');
  dropdown.empty();
  dropdown.append(`<option value="default">Filter by Keyword</option>`);
  dropdown.append(uniqueKeywords.map(keyword => `<option value="${keyword}">${keyword}</option>`));
  dropdownMobile.empty();
  dropdownMobile.append(`<option value="default">Filter by Keyword</option>`);
  dropdownMobile.append(uniqueKeywords.map(keyword => `<option value="${keyword}">${keyword}</option>`));
}

function renderGallery() { /*render the gallery images*/
  const images = gallery.getpageimages();
  const container = $('#gallery');
  container.empty();
  images.forEach(image => {
    container.append(`
      <div class="photo-item">
        <h2>${image.title}</h2>
        <img src="${image.image_url}" alt="${image.title}">
        <p>${image.description}</p>
      </div>
    `);
  });
}
$('.filter-dropdown').on('change', function () {
  const selectedKeyword = $(this).val();
  gallery.currentPage = 1;
  if (selectedKeyword === 'all') {
    gallery.filteredImages = gallery.allImages;
  } else {
    gallery.filteredImages = gallery.allImages.filter(image => image.keyword === selectedKeyword);
  }
  renderGallery();
});
$('.filter-dropdown-mobile').on('change', function () {
  const selectedKeyword = $(this).val();
  gallery.currentPage = 1;
  if (selectedKeyword === 'all') {
    gallery.filteredImages = gallery.allImages;
  } else {
    gallery.filteredImages = gallery.allImages.filter(image => image.keyword === selectedKeyword);
  }
  renderGallery();
});
/*pagination*/
$('#pagination a').on('click', function (e) {
  e.preventDefault();
  gallery.currentPage = Number($(this).attr('id').replace('page', ''));
  renderGallery();
});

loadPage();


//sorting images by horns
function sortImages() {
  const selectedSort = $('.sort-dropdown');
  const selectedSortMobile = $('.sort-dropdown-mobile');
  selectedSortMobile.empty();
  selectedSortMobile.append(`<option value=default>Sort by</option>`);
  selectedSortMobile.append(`<option value=horns-asc>Sort by Horns Ascending</option>`);
  selectedSortMobile.append(`<option value=horns-desc>Sort by Horns Descending</option>`);
  selectedSortMobile.append(`<option value=title-asc>Sort by Title A-Z</option>`);
  selectedSortMobile.append(`<option value=title-desc>Sort by Title Z-A</option>`);

  selectedSortMobile.on('change', function () {
    const selectedSort = $(this).val();
    const images = [...gallery.allImages];
    switch (selectedSort) {
      case 'horns-asc':
        images.sort((a, b) => a.horns - b.horns);
        break;
      case 'horns-desc':
        images.sort((a, b) => b.horns - a.horns);
        break;
      case 'title-asc':
        images.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'title-desc':
        images.sort((a, b) => b.title.localeCompare(a.title));
        break;
    }
    gallery.filteredImages = images;
    renderGallery();
  });
  selectedSort.empty();
  selectedSort.append(`<option value=default>Sort by</option>`);
  selectedSort.append(`<option value=horns-asc>Sort by Horns Ascending</option>`);
  selectedSort.append(`<option value=horns-desc>Sort by Horns Descending</option>`);
  selectedSort.append(`<option value=title-asc>Sort by Title A-Z</option>`);
  selectedSort.append(`<option value=title-desc>Sort by Title Z-A</option>`);




  selectedSort.on('change', function () {
    const selectedSort = $(this).val();
    const images = [...gallery.allImages];
    switch (selectedSort) {
      case 'horns-asc':
        images.sort((a, b) => a.horns - b.horns);
        break;
      case 'horns-desc':
        images.sort((a, b) => b.horns - a.horns);
        break;
      case 'title-asc':
        images.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'title-desc':
        images.sort((a, b) => b.title.localeCompare(a.title));
        break;
    }
    gallery.filteredImages = images;
    renderGallery();
  });
}

sortImages();

/*search*/
function searchImages() {
  const searchInput = $('.search-bar textarea');
  searchInput.on('input', function () {
    const searchValue = $(this).val();
    gallery.filteredImages = gallery.allImages.filter(image => image.title.includes(searchValue) || image.keyword.includes(searchValue));
    renderGallery();
  });
}
searchImages();

function menuMobile() {
  $('#menu-icon').on('click', function () {
    $('#side-menu').toggleClass('active');
    $('#menu-icon').toggleClass('active');
  });

$('#close-button').on('click', function () {
  $('#side-menu').removeClass('active');
});
}
menuMobile();

