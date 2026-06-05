import { appConfig } from "@/config/appConfig";
import { cn } from "@/lib/utils";

export default function Footer() {

    return (
        <div className={cn([
            "flex items-center justify-between w-full bg-black text-white px-16",
            `h-[${appConfig.layout.footerHeight}px]`
        ])}>

        </div>
    )
}