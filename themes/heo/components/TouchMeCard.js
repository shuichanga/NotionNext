import FlipCard from '@/components/FlipCard'
import { siteConfig } from '@/lib/config'
import SmartLink from '@/components/SmartLink'
import CONFIG from '../config'

/**
* 交流频道
* @returns
*/
export default function TouchMeCard() {
  if (!JSON.parse(siteConfig('HEO_SOCIAL_CARD', null, CONFIG))) {
    return <></>
  }

  const frontBg =
    siteConfig('HEO_SOCIAL_CARD_FRONT_BG', null, CONFIG) ||
    'https://img.450329089.xyz/PicGo/20260327161842480.png'
  const backBg =
    siteConfig('HEO_SOCIAL_CARD_BACK_BG', null, CONFIG) ||
    'https://cdn.jsdmirror.com/gh/shuichanga/image01/qsczscd.png'

  return (
    <div className={'relative h-28 text-white flex flex-col'}>
      <FlipCard
        className='cursor-pointer lg:p-6 p-4 border rounded-xl bg-[var(--heo-color-primary)] dark:bg-[var(--heo-color-accent)] dark:border-gray-600'
        frontContent={
          <div className='h-full'>
            <h2 className='font-[1000] text-3xl'>
              {siteConfig('HEO_SOCIAL_CARD_TITLE_1', null, CONFIG)}
            </h2>
            <h3 className='pt-2'>
              {siteConfig('HEO_SOCIAL_CARD_TITLE_2', null, CONFIG)}
            </h3>
            <div
              className='absolute left-0 top-0 w-full h-full'
              style={{
                background: `url("${frontBg}") center center no-repeat`
              }}></div>
          </div>
        }
        backContent={
          <SmartLink href={siteConfig('HEO_SOCIAL_CARD_URL', null, CONFIG)}>
            <div className='font-[1000] text-xl h-full'>
              {siteConfig('HEO_SOCIAL_CARD_TITLE_3', null, CONFIG)}
            </div>
            <div
              className='absolute left-0 top-0 w-full h-full'
              style={{
                background: `url("${backBg}") center center no-repeat`
              }}></div>
          </SmartLink>
        }
      />
    </div>
  )
}
