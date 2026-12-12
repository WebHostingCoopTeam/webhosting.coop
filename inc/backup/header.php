<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <!-- Meta and Search Engine Information -->
    <title>WebHosting.coop Foundation</title>
    <meta http-equiv="content-type" content="text/html; charset=utf-8" />
    <meta name="author" content="The People" />
    <meta name="keywords" content="">
    <meta name="description" content="">
    
    <!-- Devices -->
    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
    
    <!-- URL Bar Icon -->
    <link rel="icon" href="images/favicon.ico" type="image/x-icon" />

    <!-- CSS -->
        <link href="css/styles.css" type="text/css" rel="stylesheet" />
    
        <!-- Normalize -->
        <link href="css/normalize.css"  rel="stylesheet" >
    
        <!-- Icons -->
        <link href="https://maxcdn.bootstrapcdn.com/font-awesome/4.5.0/css/font-awesome.min.css"  rel="stylesheet" >

        <!-- Google Fonts -->
        <link href='https://fonts.googleapis.com/css?family=Raleway:300,400,700,800,900' rel='stylesheet' type='text/css'>

        <!-- Font Awesome -->
        <link href="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.6/css/bootstrap.min.css" rel="stylesheet">
    
        <!-- Bootstrap and demo CSS -->
        <link href="components/bootstrap/dist/css/bootstrap.min.css" rel="stylesheet">
        <link href="components/bootstrap/dist/css/bootstrap-theme.min.css" rel="stylesheet">
    
    <!-- Photo Gallery -->
    <link rel="stylesheet" href="css/blueimp-gallery.min.css">
    
    
    <!-- Slider -->
     <link href="css/bootstrap-slider.css" rel="stylesheet">

<script src="js/jquery.scrollUp.min.js"></script>
    

    <!-- Yamm styles-->
        <link href="yamm/yamm.css" rel="stylesheet">
        <!-- HTML5 shim and Respond.js IE8 support of HTML5 elements and media queries -->
        <!--if lt IE 9
        script(src='https://oss.maxcdn.com/libs/html5shiv/3.7.0/html5shiv.js')
        script(src='https://oss.maxcdn.com/libs/respond.js/1.3.0/respond.min.js') -->
    
    <!-- Form Validation -->
        <script src="js/jquery.validate.js"></script>
    
    <script>
	$.validator.setDefaults({
		submitHandler: function() {
			alert("submitted!");
		}
	});

	$().ready(function() {
		// validate the comment form when it is submitted
		$("#commentForm").validate({
  rules: {
    phone-number: {
      required: true,
      number: true
    }
  });
		
		$(function () {
  $.scrollUp({
    scrollName: 'scrollUp', // Element ID
    topDistance: '300', // Distance from top before showing element (px)
    topSpeed: 300, // Speed back to top (ms)
    animation: 'fade', // Fade, slide, none
    animationInSpeed: 200, // Animation in speed (ms)
    animationOutSpeed: 200, // Animation out speed (ms)
    scrollText: 'Scroll to top', // Text for element
    activeOverlay: false, // Set CSS color to display scrollUp active point, e.g '#00FFFF'
  });
});
    </script>
    
<style>
    .carousel-fade .carousel-inner .item {
  -webkit-transition-property: opacity;
  transition-property: opacity;
}
.carousel-fade .carousel-inner .item,
.carousel-fade .carousel-inner .active.left,
.carousel-fade .carousel-inner .active.right {
  opacity: 0;
}
.carousel-fade .carousel-inner .active,
.carousel-fade .carousel-inner .next.left,
.carousel-fade .carousel-inner .prev.right {
  opacity: 1;
}
.carousel-fade .carousel-inner .next,
.carousel-fade .carousel-inner .prev,
.carousel-fade .carousel-inner .active.left,
.carousel-fade .carousel-inner .active.right {
  left: 0;
  -webkit-transform: translate3d(0, 0, 0);
          transform: translate3d(0, 0, 0);
}
.carousel-fade .carousel-control {
  z-index: 2;
}

.item:nth-child(1) {background:url('images/webinar.jpg');background-size:cover;}
.item:nth-child(2) {background:url('images/index-slider2.jpg');background-size:cover;}
.item:nth-child(3) {background:url('images/index-slider3.jpg');background-size:cover;}
.carousel-inner .item h1,.carousel-inner .item h2,.carousel-inner .item h3,.carousel-inner .item h4{margin:0;padding:.1em;color:#fff;}
.carousel-inner .item h1{font-size:3em;}
.carousel-inner .item h2{font-size:2em;font-style:italic;}
.carousel-inner .item h3{font-size:3em;}
.carousel-inner .item h4{font-size:2em;font-style:italic;}
.carousel-inner .item button{margin:.3em;}
.carousel-inner .item p{color:#fff;padding:.3em;}
.carousel-inner .item p a{color:#fff;text-decoration:underline;}
.carousel-inner .item p a:hover{}
    
    </style>
	
</head>
<body>
<div id="fb-root"></div>
<script>(function(d, s, id) {
  var js, fjs = d.getElementsByTagName(s)[0];
  if (d.getElementById(id)) return;
  js = d.createElement(s); js.id = id;
  js.src = "//connect.facebook.net/en_US/sdk.js#xfbml=1&version=v2.5";
  fjs.parentNode.insertBefore(js, fjs);
}(document, 'script', 'facebook-jssdk'));</script>
    
    <!-- TOP BAR - START -->
<section id="topbar" class="section">
    <div class="container">
        <div class="row">
            <div class="col-lg-5 col-md-5 col-sm-5 col-xs-12 member left nomargin">
                <ul>
                    <!--<li><a href="#" title="Facebook" class="topbar-fb"><i class="fa fa-facebook"></i></a></li>
                    <li><a href="#" title="Twitter" class="topbar-twitter"><i class="fa fa-twitter"></i></a></li>
                    <li><a href="#" title="Google +" class="topbar-google"><i class="fa fa-google-plus"></i></a></li>
                    <li><a href="#" title="Linkedin" class="topbar-linkedin"><i class="fa fa-linkedin"></i></a></li>-->
                    <li><a href="#">Become a Member</a></li>
                    <li><a href="#">WHC Foundation</a></li>
                </ul>
            </div>
            <div class="col-lg-7 col-md-7 col-sm-7 col-xs-12 support right nomargin">
                <ul>
                  <li><i class="fa fa-phone"></i> (855)512.2667</li>
                    <li><i class="fa fa-comments"></i> <a href="#">Live Chat</a></li>
                    <li><i class="fa fa-support"></i> <a href="#">Support</a></li>
                    <li class="login"><button type="button" class="btn btn-contrast btn-top">Login <i class="fa fa-sign-in"></i></button></li>
                </ul>
            </div>
        </div>
    </div>
</section>
<!-- TOP BAR - END -->