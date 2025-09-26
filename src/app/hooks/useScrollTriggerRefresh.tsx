import { useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import debounce from 'lodash/debounce';

export default function useScrollTriggerRefresh() {
    useEffect(() => {
        // console.log(123)
        const debouncedRefresh = debounce(() => {
            ScrollTrigger.refresh();
        }, 200); // 依專案調整 debounce 時間

        window.addEventListener('resize', debouncedRefresh);

        return () => {
            window.removeEventListener('resize', debouncedRefresh);
            debouncedRefresh.cancel(); // 清除 debounce timer
        };
    }, []);
}
