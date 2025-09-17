import { Text } from '@mantine/core';
import Service from '../utils/http'
const obj = new Service();

       import { QRCodeSVG } from "qrcode.react"

export default function UrlResponse(props) {
   const surl = obj.getBaseURL() + '/api/s/' + props?.response?.shortCode;
   return (
       <div>
           <Text color="blue"> {surl} </Text>
       



<QRCodeSVG imageSettings={{
                     excavate: true,
                     src: '/HomeBackground.png',
                     height: 100,
                     width: 100
                 }} value={surl} size={400}>
                   <Image src={'/HomeBackground.png'} />
 </QRCodeSVG>

</div>
   )
}

