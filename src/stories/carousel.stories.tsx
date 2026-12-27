import preview from "../../.storybook/preview"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const slides = [1, 2, 3, 4, 5]

const meta = preview.meta({
  title: "UI/Carousel",
  component: Carousel,
})

export const Default = meta.story({
  render: () => (
    <Carousel aria-label="Templates" className="mx-12 w-72">
      <CarouselContent>
        {slides.map((slide) => (
          <CarouselItem key={slide}>
            <div className="flex aspect-video items-center justify-center rounded-lg border text-2xl">
              {slide}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
})

export const MultiplePerView = meta.story({
  render: () => (
    <Carousel
      aria-label="Templates"
      opts={{ align: "start" }}
      className="mx-12 w-96"
    >
      <CarouselContent>
        {slides.map((slide) => (
          <CarouselItem key={slide} className="basis-1/3">
            <div className="flex aspect-square items-center justify-center rounded-lg border text-2xl">
              {slide}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
})

export const Vertical = meta.story({
  render: () => (
    <Carousel aria-label="Templates" orientation="vertical" className="my-12 w-72">
      <CarouselContent className="h-44">
        {slides.map((slide) => (
          <CarouselItem key={slide}>
            <div className="flex h-40 items-center justify-center rounded-lg border text-2xl">
              {slide}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
})
