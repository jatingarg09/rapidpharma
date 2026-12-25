import { Directive, Input } from '@angular/core';
import { imageDimensions, imageWidths } from './data/image-dimensions';

@Directive({
  selector: 'img[rpImage]',
  standalone: true,
  host: {
    '[attr.width]': 'width',
    '[attr.height]': 'height',
    '[attr.srcset]': 'srcset',
    '[attr.src]': 'source',
  },
})
export class ResponsiveImageDirective {
  source = '';
  width?: number;
  height?: number;
  srcset?: string;

  @Input({ required: true }) set rpImage(path: string) {
    this.source = path;
    const dimensions = imageDimensions[path];
    this.width = dimensions?.[0];
    this.height = dimensions?.[1];
    // Newly added files without variants use the original.
    if (!dimensions) {
      this.srcset = undefined;
      return;
    }

    const url = encodeURI(path);
    const widths = imageWidths[path.split('/')[1]];
    this.srcset = widths.filter(w => w < dimensions[0])
      .map(w => `/responsive/${w}${url} ${w}w`)
      .concat(`${url} ${dimensions[0]}w`).join(', ');
  }
}
