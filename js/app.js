
function Gallery() {
  this.images = [];
  this.allImages = [];
}

Gallery.prototype.fetchImages = function () {
  const self = this;
  $.ajax({
    url: 'data/page-1.json',
    method: 'GET',
    success: function (data) {
      self.images = data;
      self.allImages = data;
      self.render();
    }
  });
}
Gallery.prototype.render = function () {//render the gallery
  $('#gallery').empty();
  const template = $('#photo-template').html();
  this.images.forEach(image => {
    const newElement = $(template);
    newElement.find('h2').text(image.title);
    newElement.find('img').attr('src', image.image_url).attr('alt', image.title);
    newElement.find('p').text(image.description);
    $('#gallery').append(newElement);
  });
}
const gallery = new Gallery();
$(document).ready(function () {
  gallery.fetchImages();
});
Gallery.prototype.filterImages = function (keyword) {
  if (!keyword || keyword === 'default') {
    this.images = this.allImages.slice();
  } else {
    this.images = this.allImages.filter(img => img.keyword === keyword);
  }
  this.render();
};

$('.add-image-form').on('submit', function (event) {//add image to the gallery
  event.preventDefault();
  const imageUrl = $('.image-url').val();
  const title = $('.title').val();
  const description = $('.description').val();
  const keyword = $('.keyword').val();
  const horns = $('.horns').val();
  const image = new Image(imageUrl, title, description, keyword, horns);
  gallery.addImage(image);
});
$('.filter-dropdown').on('change', function () {
  const selectedValue = $(this).val();
  gallery.filterImages(selectedValue);
});

//filter dropdown add elements
const filterDropdown = $('.filter-dropdown');
filterDropdown.append('<option value="default">Filter by Keyword</option>');
filterDropdown.append('<option value="narwhal">Narwhal</option>');
filterDropdown.append('<option value="rhino">Rhino</option>');
filterDropdown.append('<option value="unicorn">Unicorn</option>');
filterDropdown.append('<option value="unilego">UniLego</option>');
filterDropdown.append('<option value="mouflon">Mouflon</option>');
filterDropdown.append('<option value="addax">Addax</option>');
filterDropdown.append('<option value="markhor">Markhor</option>');
filterDropdown.append('<option value="chameleon">Chameleon</option>');
filterDropdown.append('<option value="lizard">Lizard</option>');
filterDropdown.append('<option value="dragon">Dragon</option>');
filterDropdown.append('<option value="triceratops">Triceratops</option>');

