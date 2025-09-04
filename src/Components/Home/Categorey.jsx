import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
// import required modules
import { EffectCoverflow, Pagination } from 'swiper/modules';
import slide1 from '../../assets/home/slide1.jpg'
import slide2 from '../../assets/home/slide2.jpg'
import slide3 from '../../assets/home/slide3.jpg'
import slide4 from '../../assets/home/slide4.jpg'
import slide5 from '../../assets/home/slide5.jpg'
import SectionTitle from '../shared/SectionTitle';
const Categorey = () => {
 
    return (
     <div className='my-16 w-11/12 mx-auto'>
      <SectionTitle
      subHeading={'From 11:00Am to 10:00Pm'}
      headin={'Order Online'}
      >
      </SectionTitle>
            <Swiper
        effect={'coverflow'}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={'auto'}
        coverflowEffect={{
          rotate: 50,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: true,
        }}
        pagination={true}
        modules={[EffectCoverflow, Pagination]}
        className="mySwiper"
      >
        <SwiperSlide>
          <img  src={slide1} />
          <h3 className=' -mt-16 ml-16 text-white uppercase text-4xl'>Salads</h3>
        </SwiperSlide>
        <SwiperSlide>
          <img  src={slide2} />
           <h3 className=' -mt-16 ml-16 text-white uppercase text-4xl'>Pizzas</h3>
        </SwiperSlide>
        <SwiperSlide>
          <img src={slide3} />
          <h3 className=' -mt-16 ml-16 text-white uppercase text-4xl'>Soups</h3>
        </SwiperSlide>
        <SwiperSlide>
          <img  src={slide4} />
           <h3 className=' -mt-16 ml-16 text-white uppercase text-4xl'>Dessetrs</h3>
        </SwiperSlide>
        <SwiperSlide>
          <img  src={slide5} />
          <h3 className=' -mt-16 ml-16 text-white uppercase text-4xl'>Salads</h3>
        </SwiperSlide>
      </Swiper>
     </div>
    );
};

export default Categorey;