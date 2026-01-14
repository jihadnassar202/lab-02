$.ajax({//get the data from the json file using ajax 
  url: 'data/page-1.json',
  method: 'GET',
  success: function (data) {
    console.log(data);
    const uniqueKeywords = [...new Set(data.map(item => item.keyword))];
    uniqueKeywords.forEach(keyword => {
      $('.filter-dropdown').append(`<option value="${keyword}">${keyword}</option>`);
    });
    $('#gallery').append(data.map(item => `
      <div class="photo-item" data-keyword="${item.keyword}">
        <h2>${item.title}</h2>
        <img src="${item.image_url}" alt="${item.title}">
        <p>${item.description}</p>
      </div>
    `));
  },
  error: function (error) {
    console.error('Error:', error);
  }
});
function Gallery() {
  this.images = [];
  this.allImages = [];
  this.itemsPerPage = 5;
  this.currentPage = 1;
}
//use ajax to get the keywords from the page-1.json file

$(document).on('change', '.filter-dropdown', function () {
  const selectedKeyword = $(this).val();
  if (selectedKeyword === 'default') {
    $('.photo-item').show();
  } else {
    $('.photo-item').each(function () {
     const itemKeyword = $(this).data('keyword');
     $(this).toggle(itemKeyword === selectedKeyword);
    });
  }
});
/*pagination*/
