import './polyfills.server.mjs';
import {
  AlertService
} from "./chunk-K322UII5.mjs";
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable,
  MatTableModule
} from "./chunk-AMHIWZGG.mjs";
import {
  MatChip,
  MatChipAvatar,
  MatChipSet,
  MatChipsModule
} from "./chunk-TPAANIQT.mjs";
import {
  MatAccordion,
  MatExpansionModule,
  MatExpansionPanel,
  MatExpansionPanelDescription,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle
} from "./chunk-YV4IC47F.mjs";
import "./chunk-67T4JWDV.mjs";
import {
  MatCheckbox,
  MatCheckboxModule
} from "./chunk-CGL3LIHV.mjs";
import {
  _MatInternalFormField
} from "./chunk-PANR3ORQ.mjs";
import {
  MatInput,
  MatInputModule
} from "./chunk-TGGBXV7S.mjs";
import {
  MatTooltipModule
} from "./chunk-5ZTOSJ53.mjs";
import {
  MatSelect,
  MatSelectModule
} from "./chunk-OHQ6EHJQ.mjs";
import {
  MatOption
} from "./chunk-B2N4AQWW.mjs";
import {
  MatFormFieldModule
} from "./chunk-DL6DCQMU.mjs";
import {
  MatTooltip
} from "./chunk-X5G3MUTL.mjs";
import "./chunk-KGMYWGD2.mjs";
import "./chunk-GRO5AIKX.mjs";
import "./chunk-ULUOUH5H.mjs";
import {
  MatFormField,
  MatLabel
} from "./chunk-2RMEWGMP.mjs";
import "./chunk-JYTLS4M3.mjs";
import "./chunk-SKUKPQEI.mjs";
import {
  DefaultValueAccessor,
  FormsModule,
  MaxLengthValidator,
  NG_VALIDATORS,
  NG_VALUE_ACCESSOR,
  NgControlStatus,
  NgModel
} from "./chunk-TCLG53A5.mjs";
import {
  MatIcon,
  MatIconModule
} from "./chunk-ASAWKJB6.mjs";
import {
  FocusMonitor,
  MatButton,
  MatButtonModule,
  MatCommonModule,
  MatIconButton,
  MatRipple,
  _CdkPrivateStyleLoader,
  _IdGenerator,
  _StructuralStylesLoader,
  _animationsDisabled
} from "./chunk-EI4IHVXM.mjs";
import "./chunk-2DLQOQ5H.mjs";
import {
  PessoaService
} from "./chunk-JHUNV5Z3.mjs";
import "./chunk-AF4QVAWH.mjs";
import {
  CommonModule,
  HttpClient,
  NgClass,
  NgIf,
  environment
} from "./chunk-OF4M3TVI.mjs";
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  HostAttributeToken,
  Injectable,
  InjectionToken,
  Input,
  NgModule,
  Observable,
  Optional,
  Output,
  ReplaySubject,
  SkipSelf,
  Subject,
  ViewChild,
  ViewEncapsulation,
  booleanAttribute,
  forwardRef,
  inject,
  input,
  map,
  numberAttribute,
  output,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵariaProperty,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdomProperty,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵprojection,
  ɵɵprojectionDef,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-D6EDYFVF.mjs";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-ML5XS5HX.mjs";

// node_modules/@angular/material/fesm2022/paginator.mjs
function MatPaginator_Conditional_2_Conditional_3_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const pageSizeOption_r3 = ctx.$implicit;
    \u0275\u0275property("value", pageSizeOption_r3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", pageSizeOption_r3, " ");
  }
}
function MatPaginator_Conditional_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-form-field", 14)(1, "mat-select", 16, 0);
    \u0275\u0275listener("selectionChange", function MatPaginator_Conditional_2_Conditional_3_Template_mat_select_selectionChange_1_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1._changePageSize($event.value));
    });
    \u0275\u0275repeaterCreate(3, MatPaginator_Conditional_2_Conditional_3_For_4_Template, 2, 2, "mat-option", 17, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 18);
    \u0275\u0275listener("click", function MatPaginator_Conditional_2_Conditional_3_Template_div_click_5_listener() {
      \u0275\u0275restoreView(_r1);
      const selectRef_r4 = \u0275\u0275reference(2);
      return \u0275\u0275resetView(selectRef_r4.open());
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("appearance", ctx_r1._formFieldAppearance)("color", ctx_r1.color);
    \u0275\u0275advance();
    \u0275\u0275property("value", ctx_r1.pageSize)("disabled", ctx_r1.disabled);
    \u0275\u0275ariaProperty("aria-labelledby", ctx_r1._pageSizeLabelId);
    \u0275\u0275property("panelClass", ctx_r1.selectConfig.panelClass || "")("disableOptionCentering", ctx_r1.selectConfig.disableOptionCentering);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1._displayedPageSizeOptions);
  }
}
function MatPaginator_Conditional_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.pageSize);
  }
}
function MatPaginator_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 13);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, MatPaginator_Conditional_2_Conditional_3_Template, 6, 7, "mat-form-field", 14);
    \u0275\u0275conditionalCreate(4, MatPaginator_Conditional_2_Conditional_4_Template, 2, 1, "div", 15);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275attribute("id", ctx_r1._pageSizeLabelId);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1._intl.itemsPerPageLabel, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1._displayedPageSizeOptions.length > 1 ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1._displayedPageSizeOptions.length <= 1 ? 4 : -1);
  }
}
function MatPaginator_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 19);
    \u0275\u0275listener("click", function MatPaginator_Conditional_6_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1._buttonClicked(0, ctx_r1._previousButtonsDisabled()));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 8);
    \u0275\u0275element(2, "path", 20);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("matTooltip", ctx_r1._intl.firstPageLabel)("matTooltipDisabled", ctx_r1._previousButtonsDisabled())("disabled", ctx_r1._previousButtonsDisabled())("tabindex", ctx_r1._previousButtonsDisabled() ? -1 : null);
    \u0275\u0275attribute("aria-label", ctx_r1._intl.firstPageLabel);
  }
}
function MatPaginator_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 21);
    \u0275\u0275listener("click", function MatPaginator_Conditional_13_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1._buttonClicked(ctx_r1.getNumberOfPages() - 1, ctx_r1._nextButtonsDisabled()));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 8);
    \u0275\u0275element(2, "path", 22);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("matTooltip", ctx_r1._intl.lastPageLabel)("matTooltipDisabled", ctx_r1._nextButtonsDisabled())("disabled", ctx_r1._nextButtonsDisabled())("tabindex", ctx_r1._nextButtonsDisabled() ? -1 : null);
    \u0275\u0275attribute("aria-label", ctx_r1._intl.lastPageLabel);
  }
}
var MatPaginatorIntl = class _MatPaginatorIntl {
  /**
   * Stream to emit from when labels are changed. Use this to notify components when the labels have
   * changed after initialization.
   */
  changes = new Subject();
  /** A label for the page size selector. */
  itemsPerPageLabel = "Items per page:";
  /** A label for the button that increments the current page. */
  nextPageLabel = "Next page";
  /** A label for the button that decrements the current page. */
  previousPageLabel = "Previous page";
  /** A label for the button that moves to the first page. */
  firstPageLabel = "First page";
  /** A label for the button that moves to the last page. */
  lastPageLabel = "Last page";
  /** A label for the range of items within the current page and the length of the whole list. */
  getRangeLabel = (page, pageSize, length) => {
    if (length == 0 || pageSize == 0) {
      return `0 of ${length}`;
    }
    length = Math.max(length, 0);
    const startIndex = page * pageSize;
    const endIndex = startIndex < length ? Math.min(startIndex + pageSize, length) : startIndex + pageSize;
    return `${startIndex + 1} \u2013 ${endIndex} of ${length}`;
  };
  static \u0275fac = function MatPaginatorIntl_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatPaginatorIntl)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _MatPaginatorIntl,
    factory: _MatPaginatorIntl.\u0275fac,
    providedIn: "root"
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatPaginatorIntl, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();
function MAT_PAGINATOR_INTL_PROVIDER_FACTORY(parentIntl) {
  return parentIntl || new MatPaginatorIntl();
}
var MAT_PAGINATOR_INTL_PROVIDER = {
  // If there is already an MatPaginatorIntl available, use that. Otherwise, provide a new one.
  provide: MatPaginatorIntl,
  deps: [[new Optional(), new SkipSelf(), MatPaginatorIntl]],
  useFactory: MAT_PAGINATOR_INTL_PROVIDER_FACTORY
};
var DEFAULT_PAGE_SIZE = 50;
var MAT_PAGINATOR_DEFAULT_OPTIONS = new InjectionToken("MAT_PAGINATOR_DEFAULT_OPTIONS");
var MatPaginator = class _MatPaginator {
  _intl = inject(MatPaginatorIntl);
  _changeDetectorRef = inject(ChangeDetectorRef);
  /** If set, styles the "page size" form field with the designated style. */
  _formFieldAppearance;
  /** ID for the DOM node containing the paginator's items per page label. */
  _pageSizeLabelId = inject(_IdGenerator).getId("mat-paginator-page-size-label-");
  _intlChanges;
  _isInitialized = false;
  _initializedStream = new ReplaySubject(1);
  /**
   * Theme color of the underlying form controls. This API is supported in M2
   * themes only,it has no effect in M3 themes. For color customization in M3, see https://material.angular.dev/components/paginator/styling.
   *
   * For information on applying color variants in M3, see
   * https://material.angular.dev/guide/material-2-theming#optional-add-backwards-compatibility-styles-for-color-variants
   */
  color;
  /** The zero-based page index of the displayed list of items. Defaulted to 0. */
  get pageIndex() {
    return this._pageIndex;
  }
  set pageIndex(value) {
    this._pageIndex = Math.max(value || 0, 0);
    this._changeDetectorRef.markForCheck();
  }
  _pageIndex = 0;
  /** The length of the total number of items that are being paginated. Defaulted to 0. */
  get length() {
    return this._length;
  }
  set length(value) {
    this._length = value || 0;
    this._changeDetectorRef.markForCheck();
  }
  _length = 0;
  /** Number of items to display on a page. By default set to 50. */
  get pageSize() {
    return this._pageSize;
  }
  set pageSize(value) {
    this._pageSize = Math.max(value || 0, 0);
    this._updateDisplayedPageSizeOptions();
  }
  _pageSize;
  /** The set of provided page size options to display to the user. */
  get pageSizeOptions() {
    return this._pageSizeOptions;
  }
  set pageSizeOptions(value) {
    this._pageSizeOptions = (value || []).map((p) => numberAttribute(p, 0));
    this._updateDisplayedPageSizeOptions();
  }
  _pageSizeOptions = [];
  /** Whether to hide the page size selection UI from the user. */
  hidePageSize = false;
  /** Whether to show the first/last buttons UI to the user. */
  showFirstLastButtons = false;
  /** Used to configure the underlying `MatSelect` inside the paginator. */
  selectConfig = {};
  /** Whether the paginator is disabled. */
  disabled = false;
  /** Event emitted when the paginator changes the page size or page index. */
  page = new EventEmitter();
  /** Displayed set of page size options. Will be sorted and include current page size. */
  _displayedPageSizeOptions;
  /** Emits when the paginator is initialized. */
  initialized = this._initializedStream;
  constructor() {
    const _intl = this._intl;
    const defaults = inject(MAT_PAGINATOR_DEFAULT_OPTIONS, {
      optional: true
    });
    this._intlChanges = _intl.changes.subscribe(() => this._changeDetectorRef.markForCheck());
    if (defaults) {
      const {
        pageSize,
        pageSizeOptions,
        hidePageSize,
        showFirstLastButtons
      } = defaults;
      if (pageSize != null) {
        this._pageSize = pageSize;
      }
      if (pageSizeOptions != null) {
        this._pageSizeOptions = pageSizeOptions;
      }
      if (hidePageSize != null) {
        this.hidePageSize = hidePageSize;
      }
      if (showFirstLastButtons != null) {
        this.showFirstLastButtons = showFirstLastButtons;
      }
    }
    this._formFieldAppearance = defaults?.formFieldAppearance || "outline";
  }
  ngOnInit() {
    this._isInitialized = true;
    this._updateDisplayedPageSizeOptions();
    this._initializedStream.next();
  }
  ngOnDestroy() {
    this._initializedStream.complete();
    this._intlChanges.unsubscribe();
  }
  /** Advances to the next page if it exists. */
  nextPage() {
    if (this.hasNextPage()) {
      this._navigate(this.pageIndex + 1);
    }
  }
  /** Move back to the previous page if it exists. */
  previousPage() {
    if (this.hasPreviousPage()) {
      this._navigate(this.pageIndex - 1);
    }
  }
  /** Move to the first page if not already there. */
  firstPage() {
    if (this.hasPreviousPage()) {
      this._navigate(0);
    }
  }
  /** Move to the last page if not already there. */
  lastPage() {
    if (this.hasNextPage()) {
      this._navigate(this.getNumberOfPages() - 1);
    }
  }
  /** Whether there is a previous page. */
  hasPreviousPage() {
    return this.pageIndex >= 1 && this.pageSize != 0;
  }
  /** Whether there is a next page. */
  hasNextPage() {
    const maxPageIndex = this.getNumberOfPages() - 1;
    return this.pageIndex < maxPageIndex && this.pageSize != 0;
  }
  /** Calculate the number of pages */
  getNumberOfPages() {
    if (!this.pageSize) {
      return 0;
    }
    return Math.ceil(this.length / this.pageSize);
  }
  /**
   * Changes the page size so that the first item displayed on the page will still be
   * displayed using the new page size.
   *
   * For example, if the page size is 10 and on the second page (items indexed 10-19) then
   * switching so that the page size is 5 will set the third page as the current page so
   * that the 10th item will still be displayed.
   */
  _changePageSize(pageSize) {
    const startIndex = this.pageIndex * this.pageSize;
    const previousPageIndex = this.pageIndex;
    this.pageIndex = Math.floor(startIndex / pageSize) || 0;
    this.pageSize = pageSize;
    this._emitPageEvent(previousPageIndex);
  }
  /** Checks whether the buttons for going forwards should be disabled. */
  _nextButtonsDisabled() {
    return this.disabled || !this.hasNextPage();
  }
  /** Checks whether the buttons for going backwards should be disabled. */
  _previousButtonsDisabled() {
    return this.disabled || !this.hasPreviousPage();
  }
  /**
   * Updates the list of page size options to display to the user. Includes making sure that
   * the page size is an option and that the list is sorted.
   */
  _updateDisplayedPageSizeOptions() {
    if (!this._isInitialized) {
      return;
    }
    if (!this.pageSize) {
      this._pageSize = this.pageSizeOptions.length != 0 ? this.pageSizeOptions[0] : DEFAULT_PAGE_SIZE;
    }
    this._displayedPageSizeOptions = this.pageSizeOptions.slice();
    if (this._displayedPageSizeOptions.indexOf(this.pageSize) === -1) {
      this._displayedPageSizeOptions.push(this.pageSize);
    }
    this._displayedPageSizeOptions.sort((a, b) => a - b);
    this._changeDetectorRef.markForCheck();
  }
  /** Emits an event notifying that a change of the paginator's properties has been triggered. */
  _emitPageEvent(previousPageIndex) {
    this.page.emit({
      previousPageIndex,
      pageIndex: this.pageIndex,
      pageSize: this.pageSize,
      length: this.length
    });
  }
  /** Navigates to a specific page index. */
  _navigate(index) {
    const previousIndex = this.pageIndex;
    if (index !== previousIndex) {
      this.pageIndex = index;
      this._emitPageEvent(previousIndex);
    }
  }
  /**
   * Callback invoked when one of the navigation buttons is called.
   * @param targetIndex Index to which the paginator should navigate.
   * @param isDisabled Whether the button is disabled.
   */
  _buttonClicked(targetIndex, isDisabled) {
    if (!isDisabled) {
      this._navigate(targetIndex);
    }
  }
  static \u0275fac = function MatPaginator_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatPaginator)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _MatPaginator,
    selectors: [["mat-paginator"]],
    hostAttrs: ["role", "group", 1, "mat-mdc-paginator"],
    inputs: {
      color: "color",
      pageIndex: [2, "pageIndex", "pageIndex", numberAttribute],
      length: [2, "length", "length", numberAttribute],
      pageSize: [2, "pageSize", "pageSize", numberAttribute],
      pageSizeOptions: "pageSizeOptions",
      hidePageSize: [2, "hidePageSize", "hidePageSize", booleanAttribute],
      showFirstLastButtons: [2, "showFirstLastButtons", "showFirstLastButtons", booleanAttribute],
      selectConfig: "selectConfig",
      disabled: [2, "disabled", "disabled", booleanAttribute]
    },
    outputs: {
      page: "page"
    },
    exportAs: ["matPaginator"],
    decls: 14,
    vars: 14,
    consts: [["selectRef", ""], [1, "mat-mdc-paginator-outer-container"], [1, "mat-mdc-paginator-container"], [1, "mat-mdc-paginator-page-size"], [1, "mat-mdc-paginator-range-actions"], ["aria-live", "polite", 1, "mat-mdc-paginator-range-label"], ["matIconButton", "", "type", "button", "matTooltipPosition", "above", "disabledInteractive", "", 1, "mat-mdc-paginator-navigation-first", 3, "matTooltip", "matTooltipDisabled", "disabled", "tabindex"], ["matIconButton", "", "type", "button", "matTooltipPosition", "above", "disabledInteractive", "", 1, "mat-mdc-paginator-navigation-previous", 3, "click", "matTooltip", "matTooltipDisabled", "disabled", "tabindex"], ["viewBox", "0 0 24 24", "focusable", "false", "aria-hidden", "true", 1, "mat-mdc-paginator-icon"], ["d", "M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"], ["matIconButton", "", "type", "button", "matTooltipPosition", "above", "disabledInteractive", "", 1, "mat-mdc-paginator-navigation-next", 3, "click", "matTooltip", "matTooltipDisabled", "disabled", "tabindex"], ["d", "M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"], ["matIconButton", "", "type", "button", "matTooltipPosition", "above", "disabledInteractive", "", 1, "mat-mdc-paginator-navigation-last", 3, "matTooltip", "matTooltipDisabled", "disabled", "tabindex"], [1, "mat-mdc-paginator-page-size-label"], [1, "mat-mdc-paginator-page-size-select", 3, "appearance", "color"], [1, "mat-mdc-paginator-page-size-value"], ["hideSingleSelectionIndicator", "", 3, "selectionChange", "value", "disabled", "aria-labelledby", "panelClass", "disableOptionCentering"], [3, "value"], [1, "mat-mdc-paginator-touch-target", 3, "click"], ["matIconButton", "", "type", "button", "matTooltipPosition", "above", "disabledInteractive", "", 1, "mat-mdc-paginator-navigation-first", 3, "click", "matTooltip", "matTooltipDisabled", "disabled", "tabindex"], ["d", "M18.41 16.59L13.82 12l4.59-4.59L17 6l-6 6 6 6zM6 6h2v12H6z"], ["matIconButton", "", "type", "button", "matTooltipPosition", "above", "disabledInteractive", "", 1, "mat-mdc-paginator-navigation-last", 3, "click", "matTooltip", "matTooltipDisabled", "disabled", "tabindex"], ["d", "M5.59 7.41L10.18 12l-4.59 4.59L7 18l6-6-6-6zM16 6h2v12h-2z"]],
    template: function MatPaginator_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 1)(1, "div", 2);
        \u0275\u0275conditionalCreate(2, MatPaginator_Conditional_2_Template, 5, 4, "div", 3);
        \u0275\u0275elementStart(3, "div", 4)(4, "div", 5);
        \u0275\u0275text(5);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(6, MatPaginator_Conditional_6_Template, 3, 5, "button", 6);
        \u0275\u0275elementStart(7, "button", 7);
        \u0275\u0275listener("click", function MatPaginator_Template_button_click_7_listener() {
          return ctx._buttonClicked(ctx.pageIndex - 1, ctx._previousButtonsDisabled());
        });
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(8, "svg", 8);
        \u0275\u0275element(9, "path", 9);
        \u0275\u0275elementEnd()();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(10, "button", 10);
        \u0275\u0275listener("click", function MatPaginator_Template_button_click_10_listener() {
          return ctx._buttonClicked(ctx.pageIndex + 1, ctx._nextButtonsDisabled());
        });
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(11, "svg", 8);
        \u0275\u0275element(12, "path", 11);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(13, MatPaginator_Conditional_13_Template, 3, 5, "button", 12);
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275conditional(!ctx.hidePageSize ? 2 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1(" ", ctx._intl.getRangeLabel(ctx.pageIndex, ctx.pageSize, ctx.length), " ");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.showFirstLastButtons ? 6 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("matTooltip", ctx._intl.previousPageLabel)("matTooltipDisabled", ctx._previousButtonsDisabled())("disabled", ctx._previousButtonsDisabled())("tabindex", ctx._previousButtonsDisabled() ? -1 : null);
        \u0275\u0275attribute("aria-label", ctx._intl.previousPageLabel);
        \u0275\u0275advance(3);
        \u0275\u0275property("matTooltip", ctx._intl.nextPageLabel)("matTooltipDisabled", ctx._nextButtonsDisabled())("disabled", ctx._nextButtonsDisabled())("tabindex", ctx._nextButtonsDisabled() ? -1 : null);
        \u0275\u0275attribute("aria-label", ctx._intl.nextPageLabel);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.showFirstLastButtons ? 13 : -1);
      }
    },
    dependencies: [MatFormField, MatSelect, MatOption, MatIconButton, MatTooltip],
    styles: [".mat-mdc-paginator{display:block;-moz-osx-font-smoothing:grayscale;-webkit-font-smoothing:antialiased;color:var(--mat-paginator-container-text-color, var(--mat-sys-on-surface));background-color:var(--mat-paginator-container-background-color, var(--mat-sys-surface));font-family:var(--mat-paginator-container-text-font, var(--mat-sys-body-small-font));line-height:var(--mat-paginator-container-text-line-height, var(--mat-sys-body-small-line-height));font-size:var(--mat-paginator-container-text-size, var(--mat-sys-body-small-size));font-weight:var(--mat-paginator-container-text-weight, var(--mat-sys-body-small-weight));letter-spacing:var(--mat-paginator-container-text-tracking, var(--mat-sys-body-small-tracking));--mat-form-field-container-height: var(--mat-paginator-form-field-container-height, 40px);--mat-form-field-container-vertical-padding: var(--mat-paginator-form-field-container-vertical-padding, 8px)}.mat-mdc-paginator .mat-mdc-select-value{font-size:var(--mat-paginator-select-trigger-text-size, var(--mat-sys-body-small-size))}.mat-mdc-paginator .mat-mdc-form-field-subscript-wrapper{display:none}.mat-mdc-paginator .mat-mdc-select{line-height:1.5}.mat-mdc-paginator-outer-container{display:flex}.mat-mdc-paginator-container{display:flex;align-items:center;justify-content:flex-end;padding:0 8px;flex-wrap:wrap;width:100%;min-height:var(--mat-paginator-container-size, 56px)}.mat-mdc-paginator-page-size{display:flex;align-items:baseline;margin-right:8px}[dir=rtl] .mat-mdc-paginator-page-size{margin-right:0;margin-left:8px}.mat-mdc-paginator-page-size-label{margin:0 4px}.mat-mdc-paginator-page-size-select{margin:0 4px;width:var(--mat-paginator-page-size-select-width, 84px)}.mat-mdc-paginator-range-label{margin:0 32px 0 24px}.mat-mdc-paginator-range-actions{display:flex;align-items:center}.mat-mdc-paginator-icon{display:inline-block;width:28px;fill:var(--mat-paginator-enabled-icon-color, var(--mat-sys-on-surface-variant))}.mat-mdc-icon-button[aria-disabled] .mat-mdc-paginator-icon{fill:var(--mat-paginator-disabled-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent))}[dir=rtl] .mat-mdc-paginator-icon{transform:rotate(180deg)}@media(forced-colors: active){.mat-mdc-icon-button[aria-disabled] .mat-mdc-paginator-icon,.mat-mdc-paginator-icon{fill:currentColor}.mat-mdc-paginator-range-actions .mat-mdc-icon-button{outline:solid 1px}.mat-mdc-paginator-range-actions .mat-mdc-icon-button[aria-disabled]{color:GrayText}}.mat-mdc-paginator-touch-target{display:var(--mat-paginator-touch-target-display, block);position:absolute;top:50%;left:50%;width:var(--mat-paginator-page-size-select-width, 84px);height:var(--mat-paginator-page-size-select-touch-target-height, 48px);background-color:rgba(0,0,0,0);transform:translate(-50%, -50%);cursor:pointer}\n"],
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatPaginator, [{
    type: Component,
    args: [{
      selector: "mat-paginator",
      exportAs: "matPaginator",
      host: {
        "class": "mat-mdc-paginator",
        "role": "group"
      },
      changeDetection: ChangeDetectionStrategy.OnPush,
      encapsulation: ViewEncapsulation.None,
      imports: [MatFormField, MatSelect, MatOption, MatIconButton, MatTooltip],
      template: '<div class="mat-mdc-paginator-outer-container">\n  <div class="mat-mdc-paginator-container">\n    @if (!hidePageSize) {\n      <div class="mat-mdc-paginator-page-size">\n        <div class="mat-mdc-paginator-page-size-label" [attr.id]="_pageSizeLabelId">\n          {{_intl.itemsPerPageLabel}}\n        </div>\n\n        @if (_displayedPageSizeOptions.length > 1) {\n          <mat-form-field\n            [appearance]="_formFieldAppearance!"\n            [color]="color"\n            class="mat-mdc-paginator-page-size-select">\n            <mat-select\n              #selectRef\n              [value]="pageSize"\n              [disabled]="disabled"\n              [aria-labelledby]="_pageSizeLabelId"\n              [panelClass]="selectConfig.panelClass || \'\'"\n              [disableOptionCentering]="selectConfig.disableOptionCentering"\n              (selectionChange)="_changePageSize($event.value)"\n              hideSingleSelectionIndicator>\n              @for (pageSizeOption of _displayedPageSizeOptions; track pageSizeOption) {\n                <mat-option [value]="pageSizeOption">\n                  {{pageSizeOption}}\n                </mat-option>\n              }\n            </mat-select>\n          <div class="mat-mdc-paginator-touch-target" (click)="selectRef.open()"></div>\n          </mat-form-field>\n        }\n\n        @if (_displayedPageSizeOptions.length <= 1) {\n          <div class="mat-mdc-paginator-page-size-value">{{pageSize}}</div>\n        }\n      </div>\n    }\n\n    <div class="mat-mdc-paginator-range-actions">\n      <div class="mat-mdc-paginator-range-label" aria-live="polite">\n        {{_intl.getRangeLabel(pageIndex, pageSize, length)}}\n      </div>\n\n      <!--\n      The buttons use `disabledInteractive` so that they can retain focus if they become disabled,\n      otherwise focus is moved to the document body. However, users should not be able to navigate\n      into these buttons, so `tabindex` is set to -1 when disabled.\n      -->\n\n      @if (showFirstLastButtons) {\n        <button matIconButton type="button"\n                class="mat-mdc-paginator-navigation-first"\n                (click)="_buttonClicked(0, _previousButtonsDisabled())"\n                [attr.aria-label]="_intl.firstPageLabel"\n                [matTooltip]="_intl.firstPageLabel"\n                [matTooltipDisabled]="_previousButtonsDisabled()"\n                matTooltipPosition="above"\n                [disabled]="_previousButtonsDisabled()"\n                [tabindex]="_previousButtonsDisabled() ? -1 : null"\n                disabledInteractive>\n          <svg class="mat-mdc-paginator-icon"\n              viewBox="0 0 24 24"\n              focusable="false"\n              aria-hidden="true">\n            <path d="M18.41 16.59L13.82 12l4.59-4.59L17 6l-6 6 6 6zM6 6h2v12H6z"/>\n          </svg>\n        </button>\n      }\n      <button matIconButton type="button"\n              class="mat-mdc-paginator-navigation-previous"\n              (click)="_buttonClicked(pageIndex - 1, _previousButtonsDisabled())"\n              [attr.aria-label]="_intl.previousPageLabel"\n              [matTooltip]="_intl.previousPageLabel"\n              [matTooltipDisabled]="_previousButtonsDisabled()"\n              matTooltipPosition="above"\n              [disabled]="_previousButtonsDisabled()"\n              [tabindex]="_previousButtonsDisabled() ? -1 : null"\n              disabledInteractive>\n        <svg class="mat-mdc-paginator-icon"\n             viewBox="0 0 24 24"\n             focusable="false"\n             aria-hidden="true">\n          <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>\n        </svg>\n      </button>\n      <button matIconButton type="button"\n              class="mat-mdc-paginator-navigation-next"\n              (click)="_buttonClicked(pageIndex + 1, _nextButtonsDisabled())"\n              [attr.aria-label]="_intl.nextPageLabel"\n              [matTooltip]="_intl.nextPageLabel"\n              [matTooltipDisabled]="_nextButtonsDisabled()"\n              matTooltipPosition="above"\n              [disabled]="_nextButtonsDisabled()"\n              [tabindex]="_nextButtonsDisabled() ? -1 : null"\n              disabledInteractive>\n        <svg class="mat-mdc-paginator-icon"\n             viewBox="0 0 24 24"\n             focusable="false"\n             aria-hidden="true">\n          <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>\n        </svg>\n      </button>\n      @if (showFirstLastButtons) {\n        <button matIconButton type="button"\n                class="mat-mdc-paginator-navigation-last"\n                (click)="_buttonClicked(getNumberOfPages() - 1, _nextButtonsDisabled())"\n                [attr.aria-label]="_intl.lastPageLabel"\n                [matTooltip]="_intl.lastPageLabel"\n                [matTooltipDisabled]="_nextButtonsDisabled()"\n                matTooltipPosition="above"\n                [disabled]="_nextButtonsDisabled()"\n                [tabindex]="_nextButtonsDisabled() ? -1 : null"\n                disabledInteractive>\n          <svg class="mat-mdc-paginator-icon"\n              viewBox="0 0 24 24"\n              focusable="false"\n              aria-hidden="true">\n            <path d="M5.59 7.41L10.18 12l-4.59 4.59L7 18l6-6-6-6zM16 6h2v12h-2z"/>\n          </svg>\n        </button>\n      }\n    </div>\n  </div>\n</div>\n',
      styles: [".mat-mdc-paginator{display:block;-moz-osx-font-smoothing:grayscale;-webkit-font-smoothing:antialiased;color:var(--mat-paginator-container-text-color, var(--mat-sys-on-surface));background-color:var(--mat-paginator-container-background-color, var(--mat-sys-surface));font-family:var(--mat-paginator-container-text-font, var(--mat-sys-body-small-font));line-height:var(--mat-paginator-container-text-line-height, var(--mat-sys-body-small-line-height));font-size:var(--mat-paginator-container-text-size, var(--mat-sys-body-small-size));font-weight:var(--mat-paginator-container-text-weight, var(--mat-sys-body-small-weight));letter-spacing:var(--mat-paginator-container-text-tracking, var(--mat-sys-body-small-tracking));--mat-form-field-container-height: var(--mat-paginator-form-field-container-height, 40px);--mat-form-field-container-vertical-padding: var(--mat-paginator-form-field-container-vertical-padding, 8px)}.mat-mdc-paginator .mat-mdc-select-value{font-size:var(--mat-paginator-select-trigger-text-size, var(--mat-sys-body-small-size))}.mat-mdc-paginator .mat-mdc-form-field-subscript-wrapper{display:none}.mat-mdc-paginator .mat-mdc-select{line-height:1.5}.mat-mdc-paginator-outer-container{display:flex}.mat-mdc-paginator-container{display:flex;align-items:center;justify-content:flex-end;padding:0 8px;flex-wrap:wrap;width:100%;min-height:var(--mat-paginator-container-size, 56px)}.mat-mdc-paginator-page-size{display:flex;align-items:baseline;margin-right:8px}[dir=rtl] .mat-mdc-paginator-page-size{margin-right:0;margin-left:8px}.mat-mdc-paginator-page-size-label{margin:0 4px}.mat-mdc-paginator-page-size-select{margin:0 4px;width:var(--mat-paginator-page-size-select-width, 84px)}.mat-mdc-paginator-range-label{margin:0 32px 0 24px}.mat-mdc-paginator-range-actions{display:flex;align-items:center}.mat-mdc-paginator-icon{display:inline-block;width:28px;fill:var(--mat-paginator-enabled-icon-color, var(--mat-sys-on-surface-variant))}.mat-mdc-icon-button[aria-disabled] .mat-mdc-paginator-icon{fill:var(--mat-paginator-disabled-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent))}[dir=rtl] .mat-mdc-paginator-icon{transform:rotate(180deg)}@media(forced-colors: active){.mat-mdc-icon-button[aria-disabled] .mat-mdc-paginator-icon,.mat-mdc-paginator-icon{fill:currentColor}.mat-mdc-paginator-range-actions .mat-mdc-icon-button{outline:solid 1px}.mat-mdc-paginator-range-actions .mat-mdc-icon-button[aria-disabled]{color:GrayText}}.mat-mdc-paginator-touch-target{display:var(--mat-paginator-touch-target-display, block);position:absolute;top:50%;left:50%;width:var(--mat-paginator-page-size-select-width, 84px);height:var(--mat-paginator-page-size-select-touch-target-height, 48px);background-color:rgba(0,0,0,0);transform:translate(-50%, -50%);cursor:pointer}\n"]
    }]
  }], () => [], {
    color: [{
      type: Input
    }],
    pageIndex: [{
      type: Input,
      args: [{
        transform: numberAttribute
      }]
    }],
    length: [{
      type: Input,
      args: [{
        transform: numberAttribute
      }]
    }],
    pageSize: [{
      type: Input,
      args: [{
        transform: numberAttribute
      }]
    }],
    pageSizeOptions: [{
      type: Input
    }],
    hidePageSize: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    showFirstLastButtons: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    selectConfig: [{
      type: Input
    }],
    disabled: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    page: [{
      type: Output
    }]
  });
})();
var MatPaginatorModule = class _MatPaginatorModule {
  static \u0275fac = function MatPaginatorModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatPaginatorModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _MatPaginatorModule,
    imports: [MatButtonModule, MatSelectModule, MatTooltipModule, MatPaginator],
    exports: [MatPaginator]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    providers: [MAT_PAGINATOR_INTL_PROVIDER],
    imports: [MatButtonModule, MatSelectModule, MatTooltipModule, MatPaginator]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatPaginatorModule, [{
    type: NgModule,
    args: [{
      imports: [MatButtonModule, MatSelectModule, MatTooltipModule, MatPaginator],
      exports: [MatPaginator],
      providers: [MAT_PAGINATOR_INTL_PROVIDER]
    }]
  }], null, null);
})();

// node_modules/@angular/material/fesm2022/slide-toggle.mjs
var _c0 = ["switch"];
var _c1 = ["*"];
function MatSlideToggle_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 11);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 13);
    \u0275\u0275element(2, "path", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "svg", 15);
    \u0275\u0275element(4, "path", 16);
    \u0275\u0275elementEnd()();
  }
}
var MAT_SLIDE_TOGGLE_DEFAULT_OPTIONS = new InjectionToken("mat-slide-toggle-default-options", {
  providedIn: "root",
  factory: () => ({
    disableToggleValue: false,
    hideIcon: false,
    disabledInteractive: false
  })
});
var MatSlideToggleChange = class {
  source;
  checked;
  constructor(source, checked) {
    this.source = source;
    this.checked = checked;
  }
};
var MatSlideToggle = class _MatSlideToggle {
  _elementRef = inject(ElementRef);
  _focusMonitor = inject(FocusMonitor);
  _changeDetectorRef = inject(ChangeDetectorRef);
  defaults = inject(MAT_SLIDE_TOGGLE_DEFAULT_OPTIONS);
  _onChange = (_) => {
  };
  _onTouched = () => {
  };
  _validatorOnChange = () => {
  };
  _uniqueId;
  _checked = false;
  _createChangeEvent(isChecked) {
    return new MatSlideToggleChange(this, isChecked);
  }
  /** Unique ID for the label element. */
  _labelId;
  /** Returns the unique id for the visual hidden button. */
  get buttonId() {
    return `${this.id || this._uniqueId}-button`;
  }
  /** Reference to the MDC switch element. */
  _switchElement;
  /** Focuses the slide-toggle. */
  focus() {
    this._switchElement.nativeElement.focus();
  }
  /** Whether noop animations are enabled. */
  _noopAnimations = _animationsDisabled();
  /** Whether the slide toggle is currently focused. */
  _focused;
  /** Name value will be applied to the input element if present. */
  name = null;
  /** A unique id for the slide-toggle input. If none is supplied, it will be auto-generated. */
  id;
  /** Whether the label should appear after or before the slide-toggle. Defaults to 'after'. */
  labelPosition = "after";
  /** Used to set the aria-label attribute on the underlying input element. */
  ariaLabel = null;
  /** Used to set the aria-labelledby attribute on the underlying input element. */
  ariaLabelledby = null;
  /** Used to set the aria-describedby attribute on the underlying input element. */
  ariaDescribedby;
  /** Whether the slide-toggle is required. */
  required;
  // TODO(crisbeto): this should be a ThemePalette, but some internal apps were abusing
  // the lack of type checking previously and assigning random strings.
  /**
   * Theme color of the slide toggle. This API is supported in M2 themes only,
   * it has no effect in M3 themes. For color customization in M3, see https://material.angular.dev/components/slide-toggle/styling.
   *
   * For information on applying color variants in M3, see
   * https://material.angular.dev/guide/material-2-theming#optional-add-backwards-compatibility-styles-for-color-variants
   */
  color;
  /** Whether the slide toggle is disabled. */
  disabled = false;
  /** Whether the slide toggle has a ripple. */
  disableRipple = false;
  /** Tabindex of slide toggle. */
  tabIndex = 0;
  /** Whether the slide-toggle element is checked or not. */
  get checked() {
    return this._checked;
  }
  set checked(value) {
    this._checked = value;
    this._changeDetectorRef.markForCheck();
  }
  /** Whether to hide the icon inside of the slide toggle. */
  hideIcon;
  /** Whether the slide toggle should remain interactive when it is disabled. */
  disabledInteractive;
  /** An event will be dispatched each time the slide-toggle changes its value. */
  change = new EventEmitter();
  /**
   * An event will be dispatched each time the slide-toggle input is toggled.
   * This event is always emitted when the user toggles the slide toggle, but this does not mean
   * the slide toggle's value has changed.
   */
  toggleChange = new EventEmitter();
  /** Returns the unique id for the visual hidden input. */
  get inputId() {
    return `${this.id || this._uniqueId}-input`;
  }
  constructor() {
    inject(_CdkPrivateStyleLoader).load(_StructuralStylesLoader);
    const tabIndex = inject(new HostAttributeToken("tabindex"), {
      optional: true
    });
    const defaults = this.defaults;
    this.tabIndex = tabIndex == null ? 0 : parseInt(tabIndex) || 0;
    this.color = defaults.color || "accent";
    this.id = this._uniqueId = inject(_IdGenerator).getId("mat-mdc-slide-toggle-");
    this.hideIcon = defaults.hideIcon ?? false;
    this.disabledInteractive = defaults.disabledInteractive ?? false;
    this._labelId = this._uniqueId + "-label";
  }
  ngAfterContentInit() {
    this._focusMonitor.monitor(this._elementRef, true).subscribe((focusOrigin) => {
      if (focusOrigin === "keyboard" || focusOrigin === "program") {
        this._focused = true;
        this._changeDetectorRef.markForCheck();
      } else if (!focusOrigin) {
        Promise.resolve().then(() => {
          this._focused = false;
          this._onTouched();
          this._changeDetectorRef.markForCheck();
        });
      }
    });
  }
  ngOnChanges(changes) {
    if (changes["required"]) {
      this._validatorOnChange();
    }
  }
  ngOnDestroy() {
    this._focusMonitor.stopMonitoring(this._elementRef);
  }
  /** Implemented as part of ControlValueAccessor. */
  writeValue(value) {
    this.checked = !!value;
  }
  /** Implemented as part of ControlValueAccessor. */
  registerOnChange(fn) {
    this._onChange = fn;
  }
  /** Implemented as part of ControlValueAccessor. */
  registerOnTouched(fn) {
    this._onTouched = fn;
  }
  /** Implemented as a part of Validator. */
  validate(control) {
    return this.required && control.value !== true ? {
      "required": true
    } : null;
  }
  /** Implemented as a part of Validator. */
  registerOnValidatorChange(fn) {
    this._validatorOnChange = fn;
  }
  /** Implemented as a part of ControlValueAccessor. */
  setDisabledState(isDisabled) {
    this.disabled = isDisabled;
    this._changeDetectorRef.markForCheck();
  }
  /** Toggles the checked state of the slide-toggle. */
  toggle() {
    this.checked = !this.checked;
    this._onChange(this.checked);
  }
  /**
   * Emits a change event on the `change` output. Also notifies the FormControl about the change.
   */
  _emitChangeEvent() {
    this._onChange(this.checked);
    this.change.emit(this._createChangeEvent(this.checked));
  }
  /** Method being called whenever the underlying button is clicked. */
  _handleClick() {
    if (!this.disabled) {
      this.toggleChange.emit();
      if (!this.defaults.disableToggleValue) {
        this.checked = !this.checked;
        this._onChange(this.checked);
        this.change.emit(new MatSlideToggleChange(this, this.checked));
      }
    }
  }
  _getAriaLabelledBy() {
    if (this.ariaLabelledby) {
      return this.ariaLabelledby;
    }
    return this.ariaLabel ? null : this._labelId;
  }
  static \u0275fac = function MatSlideToggle_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatSlideToggle)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _MatSlideToggle,
    selectors: [["mat-slide-toggle"]],
    viewQuery: function MatSlideToggle_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx._switchElement = _t.first);
      }
    },
    hostAttrs: [1, "mat-mdc-slide-toggle"],
    hostVars: 13,
    hostBindings: function MatSlideToggle_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275domProperty("id", ctx.id);
        \u0275\u0275attribute("tabindex", null)("aria-label", null)("name", null)("aria-labelledby", null);
        \u0275\u0275classMap(ctx.color ? "mat-" + ctx.color : "");
        \u0275\u0275classProp("mat-mdc-slide-toggle-focused", ctx._focused)("mat-mdc-slide-toggle-checked", ctx.checked)("_mat-animation-noopable", ctx._noopAnimations);
      }
    },
    inputs: {
      name: "name",
      id: "id",
      labelPosition: "labelPosition",
      ariaLabel: [0, "aria-label", "ariaLabel"],
      ariaLabelledby: [0, "aria-labelledby", "ariaLabelledby"],
      ariaDescribedby: [0, "aria-describedby", "ariaDescribedby"],
      required: [2, "required", "required", booleanAttribute],
      color: "color",
      disabled: [2, "disabled", "disabled", booleanAttribute],
      disableRipple: [2, "disableRipple", "disableRipple", booleanAttribute],
      tabIndex: [2, "tabIndex", "tabIndex", (value) => value == null ? 0 : numberAttribute(value)],
      checked: [2, "checked", "checked", booleanAttribute],
      hideIcon: [2, "hideIcon", "hideIcon", booleanAttribute],
      disabledInteractive: [2, "disabledInteractive", "disabledInteractive", booleanAttribute]
    },
    outputs: {
      change: "change",
      toggleChange: "toggleChange"
    },
    exportAs: ["matSlideToggle"],
    features: [\u0275\u0275ProvidersFeature([{
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => _MatSlideToggle),
      multi: true
    }, {
      provide: NG_VALIDATORS,
      useExisting: _MatSlideToggle,
      multi: true
    }]), \u0275\u0275NgOnChangesFeature],
    ngContentSelectors: _c1,
    decls: 14,
    vars: 27,
    consts: [["switch", ""], ["mat-internal-form-field", "", 3, "labelPosition"], ["role", "switch", "type", "button", 1, "mdc-switch", 3, "click", "tabIndex", "disabled"], [1, "mat-mdc-slide-toggle-touch-target"], [1, "mdc-switch__track"], [1, "mdc-switch__handle-track"], [1, "mdc-switch__handle"], [1, "mdc-switch__shadow"], [1, "mdc-elevation-overlay"], [1, "mdc-switch__ripple"], ["mat-ripple", "", 1, "mat-mdc-slide-toggle-ripple", "mat-focus-indicator", 3, "matRippleTrigger", "matRippleDisabled", "matRippleCentered"], [1, "mdc-switch__icons"], [1, "mdc-label", 3, "click", "for"], ["viewBox", "0 0 24 24", "aria-hidden", "true", 1, "mdc-switch__icon", "mdc-switch__icon--on"], ["d", "M19.69,5.23L8.96,15.96l-4.23-4.23L2.96,13.5l6,6L21.46,7L19.69,5.23z"], ["viewBox", "0 0 24 24", "aria-hidden", "true", 1, "mdc-switch__icon", "mdc-switch__icon--off"], ["d", "M20 13H4v-2h16v2z"]],
    template: function MatSlideToggle_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275projectionDef();
        \u0275\u0275elementStart(0, "div", 1)(1, "button", 2, 0);
        \u0275\u0275listener("click", function MatSlideToggle_Template_button_click_1_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx._handleClick());
        });
        \u0275\u0275element(3, "div", 3)(4, "span", 4);
        \u0275\u0275elementStart(5, "span", 5)(6, "span", 6)(7, "span", 7);
        \u0275\u0275element(8, "span", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "span", 9);
        \u0275\u0275element(10, "span", 10);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(11, MatSlideToggle_Conditional_11_Template, 5, 0, "span", 11);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(12, "label", 12);
        \u0275\u0275listener("click", function MatSlideToggle_Template_label_click_12_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView($event.stopPropagation());
        });
        \u0275\u0275projection(13);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        const switch_r2 = \u0275\u0275reference(2);
        \u0275\u0275property("labelPosition", ctx.labelPosition);
        \u0275\u0275advance();
        \u0275\u0275classProp("mdc-switch--selected", ctx.checked)("mdc-switch--unselected", !ctx.checked)("mdc-switch--checked", ctx.checked)("mdc-switch--disabled", ctx.disabled)("mat-mdc-slide-toggle-disabled-interactive", ctx.disabledInteractive);
        \u0275\u0275property("tabIndex", ctx.disabled && !ctx.disabledInteractive ? -1 : ctx.tabIndex)("disabled", ctx.disabled && !ctx.disabledInteractive);
        \u0275\u0275attribute("id", ctx.buttonId)("name", ctx.name)("aria-label", ctx.ariaLabel)("aria-labelledby", ctx._getAriaLabelledBy())("aria-describedby", ctx.ariaDescribedby)("aria-required", ctx.required || null)("aria-checked", ctx.checked)("aria-disabled", ctx.disabled && ctx.disabledInteractive ? "true" : null);
        \u0275\u0275advance(9);
        \u0275\u0275property("matRippleTrigger", switch_r2)("matRippleDisabled", ctx.disableRipple || ctx.disabled)("matRippleCentered", true);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.hideIcon ? 11 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("for", ctx.buttonId);
        \u0275\u0275attribute("id", ctx._labelId);
      }
    },
    dependencies: [MatRipple, _MatInternalFormField],
    styles: ['.mdc-switch{align-items:center;background:none;border:none;cursor:pointer;display:inline-flex;flex-shrink:0;margin:0;outline:none;overflow:visible;padding:0;position:relative;width:var(--mat-slide-toggle-track-width, 52px)}.mdc-switch.mdc-switch--disabled{cursor:default;pointer-events:none}.mdc-switch.mat-mdc-slide-toggle-disabled-interactive{pointer-events:auto}.mdc-switch__track{overflow:hidden;position:relative;width:100%;height:var(--mat-slide-toggle-track-height, 32px);border-radius:var(--mat-slide-toggle-track-shape, var(--mat-sys-corner-full))}.mdc-switch--disabled.mdc-switch .mdc-switch__track{opacity:var(--mat-slide-toggle-disabled-track-opacity, 0.12)}.mdc-switch__track::before,.mdc-switch__track::after{border:1px solid rgba(0,0,0,0);border-radius:inherit;box-sizing:border-box;content:"";height:100%;left:0;position:absolute;width:100%;border-width:var(--mat-slide-toggle-track-outline-width, 2px);border-color:var(--mat-slide-toggle-track-outline-color, var(--mat-sys-outline))}.mdc-switch--selected .mdc-switch__track::before,.mdc-switch--selected .mdc-switch__track::after{border-width:var(--mat-slide-toggle-selected-track-outline-width, 2px);border-color:var(--mat-slide-toggle-selected-track-outline-color, transparent)}.mdc-switch--disabled .mdc-switch__track::before,.mdc-switch--disabled .mdc-switch__track::after{border-width:var(--mat-slide-toggle-disabled-unselected-track-outline-width, 2px);border-color:var(--mat-slide-toggle-disabled-unselected-track-outline-color, var(--mat-sys-on-surface))}@media(forced-colors: active){.mdc-switch__track{border-color:currentColor}}.mdc-switch__track::before{transition:transform 75ms 0ms cubic-bezier(0, 0, 0.2, 1);transform:translateX(0);background:var(--mat-slide-toggle-unselected-track-color, var(--mat-sys-surface-variant))}.mdc-switch--selected .mdc-switch__track::before{transition:transform 75ms 0ms cubic-bezier(0.4, 0, 0.6, 1);transform:translateX(100%)}[dir=rtl] .mdc-switch--selected .mdc-switch--selected .mdc-switch__track::before{transform:translateX(-100%)}.mdc-switch--selected .mdc-switch__track::before{opacity:var(--mat-slide-toggle-hidden-track-opacity, 0);transition:var(--mat-slide-toggle-hidden-track-transition, opacity 75ms)}.mdc-switch--unselected .mdc-switch__track::before{opacity:var(--mat-slide-toggle-visible-track-opacity, 1);transition:var(--mat-slide-toggle-visible-track-transition, opacity 75ms)}.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::before{background:var(--mat-slide-toggle-unselected-hover-track-color, var(--mat-sys-surface-variant))}.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::before{background:var(--mat-slide-toggle-unselected-focus-track-color, var(--mat-sys-surface-variant))}.mdc-switch:enabled:active .mdc-switch__track::before{background:var(--mat-slide-toggle-unselected-pressed-track-color, var(--mat-sys-surface-variant))}.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:hover:not(:focus):not(:active) .mdc-switch__track::before,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:focus:not(:active) .mdc-switch__track::before,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:active .mdc-switch__track::before,.mdc-switch.mdc-switch--disabled .mdc-switch__track::before{background:var(--mat-slide-toggle-disabled-unselected-track-color, var(--mat-sys-surface-variant))}.mdc-switch__track::after{transform:translateX(-100%);background:var(--mat-slide-toggle-selected-track-color, var(--mat-sys-primary))}[dir=rtl] .mdc-switch__track::after{transform:translateX(100%)}.mdc-switch--selected .mdc-switch__track::after{transform:translateX(0)}.mdc-switch--selected .mdc-switch__track::after{opacity:var(--mat-slide-toggle-visible-track-opacity, 1);transition:var(--mat-slide-toggle-visible-track-transition, opacity 75ms)}.mdc-switch--unselected .mdc-switch__track::after{opacity:var(--mat-slide-toggle-hidden-track-opacity, 0);transition:var(--mat-slide-toggle-hidden-track-transition, opacity 75ms)}.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::after{background:var(--mat-slide-toggle-selected-hover-track-color, var(--mat-sys-primary))}.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::after{background:var(--mat-slide-toggle-selected-focus-track-color, var(--mat-sys-primary))}.mdc-switch:enabled:active .mdc-switch__track::after{background:var(--mat-slide-toggle-selected-pressed-track-color, var(--mat-sys-primary))}.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:hover:not(:focus):not(:active) .mdc-switch__track::after,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:focus:not(:active) .mdc-switch__track::after,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:active .mdc-switch__track::after,.mdc-switch.mdc-switch--disabled .mdc-switch__track::after{background:var(--mat-slide-toggle-disabled-selected-track-color, var(--mat-sys-on-surface))}.mdc-switch__handle-track{height:100%;pointer-events:none;position:absolute;top:0;transition:transform 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);left:0;right:auto;transform:translateX(0);width:calc(100% - var(--mat-slide-toggle-handle-width))}[dir=rtl] .mdc-switch__handle-track{left:auto;right:0}.mdc-switch--selected .mdc-switch__handle-track{transform:translateX(100%)}[dir=rtl] .mdc-switch--selected .mdc-switch__handle-track{transform:translateX(-100%)}.mdc-switch__handle{display:flex;pointer-events:auto;position:absolute;top:50%;transform:translateY(-50%);left:0;right:auto;transition:width 75ms cubic-bezier(0.4, 0, 0.2, 1),height 75ms cubic-bezier(0.4, 0, 0.2, 1),margin 75ms cubic-bezier(0.4, 0, 0.2, 1);width:var(--mat-slide-toggle-handle-width);height:var(--mat-slide-toggle-handle-height);border-radius:var(--mat-slide-toggle-handle-shape, var(--mat-sys-corner-full))}[dir=rtl] .mdc-switch__handle{left:auto;right:0}.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle{width:var(--mat-slide-toggle-unselected-handle-size, 16px);height:var(--mat-slide-toggle-unselected-handle-size, 16px);margin:var(--mat-slide-toggle-unselected-handle-horizontal-margin, 0 8px)}.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle:has(.mdc-switch__icons){margin:var(--mat-slide-toggle-unselected-with-icon-handle-horizontal-margin, 0 4px)}.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle{width:var(--mat-slide-toggle-selected-handle-size, 24px);height:var(--mat-slide-toggle-selected-handle-size, 24px);margin:var(--mat-slide-toggle-selected-handle-horizontal-margin, 0 24px)}.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle:has(.mdc-switch__icons){margin:var(--mat-slide-toggle-selected-with-icon-handle-horizontal-margin, 0 24px)}.mat-mdc-slide-toggle .mdc-switch__handle:has(.mdc-switch__icons){width:var(--mat-slide-toggle-with-icon-handle-size, 24px);height:var(--mat-slide-toggle-with-icon-handle-size, 24px)}.mat-mdc-slide-toggle .mdc-switch:active:not(.mdc-switch--disabled) .mdc-switch__handle{width:var(--mat-slide-toggle-pressed-handle-size, 28px);height:var(--mat-slide-toggle-pressed-handle-size, 28px)}.mat-mdc-slide-toggle .mdc-switch--selected:active:not(.mdc-switch--disabled) .mdc-switch__handle{margin:var(--mat-slide-toggle-selected-pressed-handle-horizontal-margin, 0 22px)}.mat-mdc-slide-toggle .mdc-switch--unselected:active:not(.mdc-switch--disabled) .mdc-switch__handle{margin:var(--mat-slide-toggle-unselected-pressed-handle-horizontal-margin, 0 2px)}.mdc-switch--disabled.mdc-switch--selected .mdc-switch__handle::after{opacity:var(--mat-slide-toggle-disabled-selected-handle-opacity, 1)}.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__handle::after{opacity:var(--mat-slide-toggle-disabled-unselected-handle-opacity, 0.38)}.mdc-switch__handle::before,.mdc-switch__handle::after{border:1px solid rgba(0,0,0,0);border-radius:inherit;box-sizing:border-box;content:"";width:100%;height:100%;left:0;position:absolute;top:0;transition:background-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1),border-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);z-index:-1}@media(forced-colors: active){.mdc-switch__handle::before,.mdc-switch__handle::after{border-color:currentColor}}.mdc-switch--selected:enabled .mdc-switch__handle::after{background:var(--mat-slide-toggle-selected-handle-color, var(--mat-sys-on-primary))}.mdc-switch--selected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after{background:var(--mat-slide-toggle-selected-hover-handle-color, var(--mat-sys-primary-container))}.mdc-switch--selected:enabled:focus:not(:active) .mdc-switch__handle::after{background:var(--mat-slide-toggle-selected-focus-handle-color, var(--mat-sys-primary-container))}.mdc-switch--selected:enabled:active .mdc-switch__handle::after{background:var(--mat-slide-toggle-selected-pressed-handle-color, var(--mat-sys-primary-container))}.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--selected:hover:not(:focus):not(:active) .mdc-switch__handle::after,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--selected:focus:not(:active) .mdc-switch__handle::after,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--selected:active .mdc-switch__handle::after,.mdc-switch--selected.mdc-switch--disabled .mdc-switch__handle::after{background:var(--mat-slide-toggle-disabled-selected-handle-color, var(--mat-sys-surface))}.mdc-switch--unselected:enabled .mdc-switch__handle::after{background:var(--mat-slide-toggle-unselected-handle-color, var(--mat-sys-outline))}.mdc-switch--unselected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after{background:var(--mat-slide-toggle-unselected-hover-handle-color, var(--mat-sys-on-surface-variant))}.mdc-switch--unselected:enabled:focus:not(:active) .mdc-switch__handle::after{background:var(--mat-slide-toggle-unselected-focus-handle-color, var(--mat-sys-on-surface-variant))}.mdc-switch--unselected:enabled:active .mdc-switch__handle::after{background:var(--mat-slide-toggle-unselected-pressed-handle-color, var(--mat-sys-on-surface-variant))}.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__handle::after{background:var(--mat-slide-toggle-disabled-unselected-handle-color, var(--mat-sys-on-surface))}.mdc-switch__handle::before{background:var(--mat-slide-toggle-handle-surface-color)}.mdc-switch__shadow{border-radius:inherit;bottom:0;left:0;position:absolute;right:0;top:0}.mdc-switch:enabled .mdc-switch__shadow{box-shadow:var(--mat-slide-toggle-handle-elevation-shadow)}.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:hover:not(:focus):not(:active) .mdc-switch__shadow,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:focus:not(:active) .mdc-switch__shadow,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:active .mdc-switch__shadow,.mdc-switch.mdc-switch--disabled .mdc-switch__shadow{box-shadow:var(--mat-slide-toggle-disabled-handle-elevation-shadow)}.mdc-switch__ripple{left:50%;position:absolute;top:50%;transform:translate(-50%, -50%);z-index:-1;width:var(--mat-slide-toggle-state-layer-size, 40px);height:var(--mat-slide-toggle-state-layer-size, 40px)}.mdc-switch__ripple::after{content:"";opacity:0}.mdc-switch--disabled .mdc-switch__ripple::after{display:none}.mat-mdc-slide-toggle-disabled-interactive .mdc-switch__ripple::after{display:block}.mdc-switch:hover .mdc-switch__ripple::after{transition:75ms opacity cubic-bezier(0, 0, 0.2, 1)}.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:enabled:focus .mdc-switch__ripple::after,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:enabled:active .mdc-switch__ripple::after,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:enabled:hover:not(:focus) .mdc-switch__ripple::after,.mdc-switch--unselected:enabled:hover:not(:focus) .mdc-switch__ripple::after{background:var(--mat-slide-toggle-unselected-hover-state-layer-color, var(--mat-sys-on-surface));opacity:var(--mat-slide-toggle-unselected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity))}.mdc-switch--unselected:enabled:focus .mdc-switch__ripple::after{background:var(--mat-slide-toggle-unselected-focus-state-layer-color, var(--mat-sys-on-surface));opacity:var(--mat-slide-toggle-unselected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity))}.mdc-switch--unselected:enabled:active .mdc-switch__ripple::after{background:var(--mat-slide-toggle-unselected-pressed-state-layer-color, var(--mat-sys-on-surface));opacity:var(--mat-slide-toggle-unselected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));transition:opacity 75ms linear}.mdc-switch--selected:enabled:hover:not(:focus) .mdc-switch__ripple::after{background:var(--mat-slide-toggle-selected-hover-state-layer-color, var(--mat-sys-primary));opacity:var(--mat-slide-toggle-selected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity))}.mdc-switch--selected:enabled:focus .mdc-switch__ripple::after{background:var(--mat-slide-toggle-selected-focus-state-layer-color, var(--mat-sys-primary));opacity:var(--mat-slide-toggle-selected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity))}.mdc-switch--selected:enabled:active .mdc-switch__ripple::after{background:var(--mat-slide-toggle-selected-pressed-state-layer-color, var(--mat-sys-primary));opacity:var(--mat-slide-toggle-selected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));transition:opacity 75ms linear}.mdc-switch__icons{position:relative;height:100%;width:100%;z-index:1;transform:translateZ(0)}.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__icons{opacity:var(--mat-slide-toggle-disabled-unselected-icon-opacity, 0.38)}.mdc-switch--disabled.mdc-switch--selected .mdc-switch__icons{opacity:var(--mat-slide-toggle-disabled-selected-icon-opacity, 0.38)}.mdc-switch__icon{bottom:0;left:0;margin:auto;position:absolute;right:0;top:0;opacity:0;transition:opacity 30ms 0ms cubic-bezier(0.4, 0, 1, 1)}.mdc-switch--unselected .mdc-switch__icon{width:var(--mat-slide-toggle-unselected-icon-size, 16px);height:var(--mat-slide-toggle-unselected-icon-size, 16px);fill:var(--mat-slide-toggle-unselected-icon-color, var(--mat-sys-surface-variant))}.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__icon{fill:var(--mat-slide-toggle-disabled-unselected-icon-color, var(--mat-sys-surface-variant))}.mdc-switch--selected .mdc-switch__icon{width:var(--mat-slide-toggle-selected-icon-size, 16px);height:var(--mat-slide-toggle-selected-icon-size, 16px);fill:var(--mat-slide-toggle-selected-icon-color, var(--mat-sys-on-primary-container))}.mdc-switch--selected.mdc-switch--disabled .mdc-switch__icon{fill:var(--mat-slide-toggle-disabled-selected-icon-color, var(--mat-sys-on-surface))}.mdc-switch--selected .mdc-switch__icon--on,.mdc-switch--unselected .mdc-switch__icon--off{opacity:1;transition:opacity 45ms 30ms cubic-bezier(0, 0, 0.2, 1)}.mat-mdc-slide-toggle{-webkit-user-select:none;user-select:none;display:inline-block;-webkit-tap-highlight-color:rgba(0,0,0,0);outline:0}.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple,.mat-mdc-slide-toggle .mdc-switch__ripple::after{top:0;left:0;right:0;bottom:0;position:absolute;border-radius:50%;pointer-events:none}.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple:not(:empty),.mat-mdc-slide-toggle .mdc-switch__ripple::after:not(:empty){transform:translateZ(0)}.mat-mdc-slide-toggle.mat-mdc-slide-toggle-focused .mat-focus-indicator::before{content:""}.mat-mdc-slide-toggle .mat-internal-form-field{color:var(--mat-slide-toggle-label-text-color, var(--mat-sys-on-surface));font-family:var(--mat-slide-toggle-label-text-font, var(--mat-sys-body-medium-font));line-height:var(--mat-slide-toggle-label-text-line-height, var(--mat-sys-body-medium-line-height));font-size:var(--mat-slide-toggle-label-text-size, var(--mat-sys-body-medium-size));letter-spacing:var(--mat-slide-toggle-label-text-tracking, var(--mat-sys-body-medium-tracking));font-weight:var(--mat-slide-toggle-label-text-weight, var(--mat-sys-body-medium-weight))}.mat-mdc-slide-toggle .mat-ripple-element{opacity:.12}.mat-mdc-slide-toggle .mat-focus-indicator::before{border-radius:50%}.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle-track,.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__icon,.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::before,.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::after,.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::before,.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::after{transition:none}.mat-mdc-slide-toggle .mdc-switch:enabled+.mdc-label{cursor:pointer}.mat-mdc-slide-toggle .mdc-switch--disabled+label{color:var(--mat-slide-toggle-disabled-label-text-color, var(--mat-sys-on-surface))}.mat-mdc-slide-toggle-touch-target{position:absolute;top:50%;left:50%;height:var(--mat-slide-toggle-touch-target-size, 48px);width:100%;transform:translate(-50%, -50%);display:var(--mat-slide-toggle-touch-target-display, block)}[dir=rtl] .mat-mdc-slide-toggle-touch-target{left:auto;right:50%;transform:translate(50%, -50%)}\n'],
    encapsulation: 2,
    changeDetection: 0
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatSlideToggle, [{
    type: Component,
    args: [{
      selector: "mat-slide-toggle",
      host: {
        "class": "mat-mdc-slide-toggle",
        "[id]": "id",
        // Needs to be removed since it causes some a11y issues (see #21266).
        "[attr.tabindex]": "null",
        "[attr.aria-label]": "null",
        "[attr.name]": "null",
        "[attr.aria-labelledby]": "null",
        "[class.mat-mdc-slide-toggle-focused]": "_focused",
        "[class.mat-mdc-slide-toggle-checked]": "checked",
        "[class._mat-animation-noopable]": "_noopAnimations",
        "[class]": 'color ? "mat-" + color : ""'
      },
      exportAs: "matSlideToggle",
      encapsulation: ViewEncapsulation.None,
      changeDetection: ChangeDetectionStrategy.OnPush,
      providers: [{
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => MatSlideToggle),
        multi: true
      }, {
        provide: NG_VALIDATORS,
        useExisting: MatSlideToggle,
        multi: true
      }],
      imports: [MatRipple, _MatInternalFormField],
      template: `<div mat-internal-form-field [labelPosition]="labelPosition">
  <button
    class="mdc-switch"
    role="switch"
    type="button"
    [class.mdc-switch--selected]="checked"
    [class.mdc-switch--unselected]="!checked"
    [class.mdc-switch--checked]="checked"
    [class.mdc-switch--disabled]="disabled"
    [class.mat-mdc-slide-toggle-disabled-interactive]="disabledInteractive"
    [tabIndex]="disabled && !disabledInteractive ? -1 : tabIndex"
    [disabled]="disabled && !disabledInteractive"
    [attr.id]="buttonId"
    [attr.name]="name"
    [attr.aria-label]="ariaLabel"
    [attr.aria-labelledby]="_getAriaLabelledBy()"
    [attr.aria-describedby]="ariaDescribedby"
    [attr.aria-required]="required || null"
    [attr.aria-checked]="checked"
    [attr.aria-disabled]="disabled && disabledInteractive ? 'true' : null"
    (click)="_handleClick()"
    #switch>
    <div class="mat-mdc-slide-toggle-touch-target"></div>
    <span class="mdc-switch__track"></span>
    <span class="mdc-switch__handle-track">
      <span class="mdc-switch__handle">
        <span class="mdc-switch__shadow">
          <span class="mdc-elevation-overlay"></span>
        </span>
        <span class="mdc-switch__ripple">
          <span class="mat-mdc-slide-toggle-ripple mat-focus-indicator" mat-ripple
            [matRippleTrigger]="switch"
            [matRippleDisabled]="disableRipple || disabled"
            [matRippleCentered]="true"></span>
        </span>
        @if (!hideIcon) {
          <span class="mdc-switch__icons">
            <svg
              class="mdc-switch__icon mdc-switch__icon--on"
              viewBox="0 0 24 24"
              aria-hidden="true">
              <path d="M19.69,5.23L8.96,15.96l-4.23-4.23L2.96,13.5l6,6L21.46,7L19.69,5.23z" />
            </svg>
            <svg
              class="mdc-switch__icon mdc-switch__icon--off"
              viewBox="0 0 24 24"
              aria-hidden="true">
              <path d="M20 13H4v-2h16v2z" />
            </svg>
          </span>
        }
      </span>
    </span>
  </button>

  <!--
    Clicking on the label will trigger another click event from the button.
    Stop propagation here so other listeners further up in the DOM don't execute twice.
  -->
  <label class="mdc-label" [for]="buttonId" [attr.id]="_labelId" (click)="$event.stopPropagation()">
    <ng-content></ng-content>
  </label>
</div>
`,
      styles: ['.mdc-switch{align-items:center;background:none;border:none;cursor:pointer;display:inline-flex;flex-shrink:0;margin:0;outline:none;overflow:visible;padding:0;position:relative;width:var(--mat-slide-toggle-track-width, 52px)}.mdc-switch.mdc-switch--disabled{cursor:default;pointer-events:none}.mdc-switch.mat-mdc-slide-toggle-disabled-interactive{pointer-events:auto}.mdc-switch__track{overflow:hidden;position:relative;width:100%;height:var(--mat-slide-toggle-track-height, 32px);border-radius:var(--mat-slide-toggle-track-shape, var(--mat-sys-corner-full))}.mdc-switch--disabled.mdc-switch .mdc-switch__track{opacity:var(--mat-slide-toggle-disabled-track-opacity, 0.12)}.mdc-switch__track::before,.mdc-switch__track::after{border:1px solid rgba(0,0,0,0);border-radius:inherit;box-sizing:border-box;content:"";height:100%;left:0;position:absolute;width:100%;border-width:var(--mat-slide-toggle-track-outline-width, 2px);border-color:var(--mat-slide-toggle-track-outline-color, var(--mat-sys-outline))}.mdc-switch--selected .mdc-switch__track::before,.mdc-switch--selected .mdc-switch__track::after{border-width:var(--mat-slide-toggle-selected-track-outline-width, 2px);border-color:var(--mat-slide-toggle-selected-track-outline-color, transparent)}.mdc-switch--disabled .mdc-switch__track::before,.mdc-switch--disabled .mdc-switch__track::after{border-width:var(--mat-slide-toggle-disabled-unselected-track-outline-width, 2px);border-color:var(--mat-slide-toggle-disabled-unselected-track-outline-color, var(--mat-sys-on-surface))}@media(forced-colors: active){.mdc-switch__track{border-color:currentColor}}.mdc-switch__track::before{transition:transform 75ms 0ms cubic-bezier(0, 0, 0.2, 1);transform:translateX(0);background:var(--mat-slide-toggle-unselected-track-color, var(--mat-sys-surface-variant))}.mdc-switch--selected .mdc-switch__track::before{transition:transform 75ms 0ms cubic-bezier(0.4, 0, 0.6, 1);transform:translateX(100%)}[dir=rtl] .mdc-switch--selected .mdc-switch--selected .mdc-switch__track::before{transform:translateX(-100%)}.mdc-switch--selected .mdc-switch__track::before{opacity:var(--mat-slide-toggle-hidden-track-opacity, 0);transition:var(--mat-slide-toggle-hidden-track-transition, opacity 75ms)}.mdc-switch--unselected .mdc-switch__track::before{opacity:var(--mat-slide-toggle-visible-track-opacity, 1);transition:var(--mat-slide-toggle-visible-track-transition, opacity 75ms)}.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::before{background:var(--mat-slide-toggle-unselected-hover-track-color, var(--mat-sys-surface-variant))}.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::before{background:var(--mat-slide-toggle-unselected-focus-track-color, var(--mat-sys-surface-variant))}.mdc-switch:enabled:active .mdc-switch__track::before{background:var(--mat-slide-toggle-unselected-pressed-track-color, var(--mat-sys-surface-variant))}.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:hover:not(:focus):not(:active) .mdc-switch__track::before,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:focus:not(:active) .mdc-switch__track::before,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:active .mdc-switch__track::before,.mdc-switch.mdc-switch--disabled .mdc-switch__track::before{background:var(--mat-slide-toggle-disabled-unselected-track-color, var(--mat-sys-surface-variant))}.mdc-switch__track::after{transform:translateX(-100%);background:var(--mat-slide-toggle-selected-track-color, var(--mat-sys-primary))}[dir=rtl] .mdc-switch__track::after{transform:translateX(100%)}.mdc-switch--selected .mdc-switch__track::after{transform:translateX(0)}.mdc-switch--selected .mdc-switch__track::after{opacity:var(--mat-slide-toggle-visible-track-opacity, 1);transition:var(--mat-slide-toggle-visible-track-transition, opacity 75ms)}.mdc-switch--unselected .mdc-switch__track::after{opacity:var(--mat-slide-toggle-hidden-track-opacity, 0);transition:var(--mat-slide-toggle-hidden-track-transition, opacity 75ms)}.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::after{background:var(--mat-slide-toggle-selected-hover-track-color, var(--mat-sys-primary))}.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::after{background:var(--mat-slide-toggle-selected-focus-track-color, var(--mat-sys-primary))}.mdc-switch:enabled:active .mdc-switch__track::after{background:var(--mat-slide-toggle-selected-pressed-track-color, var(--mat-sys-primary))}.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:hover:not(:focus):not(:active) .mdc-switch__track::after,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:focus:not(:active) .mdc-switch__track::after,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:active .mdc-switch__track::after,.mdc-switch.mdc-switch--disabled .mdc-switch__track::after{background:var(--mat-slide-toggle-disabled-selected-track-color, var(--mat-sys-on-surface))}.mdc-switch__handle-track{height:100%;pointer-events:none;position:absolute;top:0;transition:transform 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);left:0;right:auto;transform:translateX(0);width:calc(100% - var(--mat-slide-toggle-handle-width))}[dir=rtl] .mdc-switch__handle-track{left:auto;right:0}.mdc-switch--selected .mdc-switch__handle-track{transform:translateX(100%)}[dir=rtl] .mdc-switch--selected .mdc-switch__handle-track{transform:translateX(-100%)}.mdc-switch__handle{display:flex;pointer-events:auto;position:absolute;top:50%;transform:translateY(-50%);left:0;right:auto;transition:width 75ms cubic-bezier(0.4, 0, 0.2, 1),height 75ms cubic-bezier(0.4, 0, 0.2, 1),margin 75ms cubic-bezier(0.4, 0, 0.2, 1);width:var(--mat-slide-toggle-handle-width);height:var(--mat-slide-toggle-handle-height);border-radius:var(--mat-slide-toggle-handle-shape, var(--mat-sys-corner-full))}[dir=rtl] .mdc-switch__handle{left:auto;right:0}.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle{width:var(--mat-slide-toggle-unselected-handle-size, 16px);height:var(--mat-slide-toggle-unselected-handle-size, 16px);margin:var(--mat-slide-toggle-unselected-handle-horizontal-margin, 0 8px)}.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle:has(.mdc-switch__icons){margin:var(--mat-slide-toggle-unselected-with-icon-handle-horizontal-margin, 0 4px)}.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle{width:var(--mat-slide-toggle-selected-handle-size, 24px);height:var(--mat-slide-toggle-selected-handle-size, 24px);margin:var(--mat-slide-toggle-selected-handle-horizontal-margin, 0 24px)}.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle:has(.mdc-switch__icons){margin:var(--mat-slide-toggle-selected-with-icon-handle-horizontal-margin, 0 24px)}.mat-mdc-slide-toggle .mdc-switch__handle:has(.mdc-switch__icons){width:var(--mat-slide-toggle-with-icon-handle-size, 24px);height:var(--mat-slide-toggle-with-icon-handle-size, 24px)}.mat-mdc-slide-toggle .mdc-switch:active:not(.mdc-switch--disabled) .mdc-switch__handle{width:var(--mat-slide-toggle-pressed-handle-size, 28px);height:var(--mat-slide-toggle-pressed-handle-size, 28px)}.mat-mdc-slide-toggle .mdc-switch--selected:active:not(.mdc-switch--disabled) .mdc-switch__handle{margin:var(--mat-slide-toggle-selected-pressed-handle-horizontal-margin, 0 22px)}.mat-mdc-slide-toggle .mdc-switch--unselected:active:not(.mdc-switch--disabled) .mdc-switch__handle{margin:var(--mat-slide-toggle-unselected-pressed-handle-horizontal-margin, 0 2px)}.mdc-switch--disabled.mdc-switch--selected .mdc-switch__handle::after{opacity:var(--mat-slide-toggle-disabled-selected-handle-opacity, 1)}.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__handle::after{opacity:var(--mat-slide-toggle-disabled-unselected-handle-opacity, 0.38)}.mdc-switch__handle::before,.mdc-switch__handle::after{border:1px solid rgba(0,0,0,0);border-radius:inherit;box-sizing:border-box;content:"";width:100%;height:100%;left:0;position:absolute;top:0;transition:background-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1),border-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);z-index:-1}@media(forced-colors: active){.mdc-switch__handle::before,.mdc-switch__handle::after{border-color:currentColor}}.mdc-switch--selected:enabled .mdc-switch__handle::after{background:var(--mat-slide-toggle-selected-handle-color, var(--mat-sys-on-primary))}.mdc-switch--selected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after{background:var(--mat-slide-toggle-selected-hover-handle-color, var(--mat-sys-primary-container))}.mdc-switch--selected:enabled:focus:not(:active) .mdc-switch__handle::after{background:var(--mat-slide-toggle-selected-focus-handle-color, var(--mat-sys-primary-container))}.mdc-switch--selected:enabled:active .mdc-switch__handle::after{background:var(--mat-slide-toggle-selected-pressed-handle-color, var(--mat-sys-primary-container))}.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--selected:hover:not(:focus):not(:active) .mdc-switch__handle::after,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--selected:focus:not(:active) .mdc-switch__handle::after,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--selected:active .mdc-switch__handle::after,.mdc-switch--selected.mdc-switch--disabled .mdc-switch__handle::after{background:var(--mat-slide-toggle-disabled-selected-handle-color, var(--mat-sys-surface))}.mdc-switch--unselected:enabled .mdc-switch__handle::after{background:var(--mat-slide-toggle-unselected-handle-color, var(--mat-sys-outline))}.mdc-switch--unselected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after{background:var(--mat-slide-toggle-unselected-hover-handle-color, var(--mat-sys-on-surface-variant))}.mdc-switch--unselected:enabled:focus:not(:active) .mdc-switch__handle::after{background:var(--mat-slide-toggle-unselected-focus-handle-color, var(--mat-sys-on-surface-variant))}.mdc-switch--unselected:enabled:active .mdc-switch__handle::after{background:var(--mat-slide-toggle-unselected-pressed-handle-color, var(--mat-sys-on-surface-variant))}.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__handle::after{background:var(--mat-slide-toggle-disabled-unselected-handle-color, var(--mat-sys-on-surface))}.mdc-switch__handle::before{background:var(--mat-slide-toggle-handle-surface-color)}.mdc-switch__shadow{border-radius:inherit;bottom:0;left:0;position:absolute;right:0;top:0}.mdc-switch:enabled .mdc-switch__shadow{box-shadow:var(--mat-slide-toggle-handle-elevation-shadow)}.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:hover:not(:focus):not(:active) .mdc-switch__shadow,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:focus:not(:active) .mdc-switch__shadow,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:active .mdc-switch__shadow,.mdc-switch.mdc-switch--disabled .mdc-switch__shadow{box-shadow:var(--mat-slide-toggle-disabled-handle-elevation-shadow)}.mdc-switch__ripple{left:50%;position:absolute;top:50%;transform:translate(-50%, -50%);z-index:-1;width:var(--mat-slide-toggle-state-layer-size, 40px);height:var(--mat-slide-toggle-state-layer-size, 40px)}.mdc-switch__ripple::after{content:"";opacity:0}.mdc-switch--disabled .mdc-switch__ripple::after{display:none}.mat-mdc-slide-toggle-disabled-interactive .mdc-switch__ripple::after{display:block}.mdc-switch:hover .mdc-switch__ripple::after{transition:75ms opacity cubic-bezier(0, 0, 0.2, 1)}.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:enabled:focus .mdc-switch__ripple::after,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:enabled:active .mdc-switch__ripple::after,.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:enabled:hover:not(:focus) .mdc-switch__ripple::after,.mdc-switch--unselected:enabled:hover:not(:focus) .mdc-switch__ripple::after{background:var(--mat-slide-toggle-unselected-hover-state-layer-color, var(--mat-sys-on-surface));opacity:var(--mat-slide-toggle-unselected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity))}.mdc-switch--unselected:enabled:focus .mdc-switch__ripple::after{background:var(--mat-slide-toggle-unselected-focus-state-layer-color, var(--mat-sys-on-surface));opacity:var(--mat-slide-toggle-unselected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity))}.mdc-switch--unselected:enabled:active .mdc-switch__ripple::after{background:var(--mat-slide-toggle-unselected-pressed-state-layer-color, var(--mat-sys-on-surface));opacity:var(--mat-slide-toggle-unselected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));transition:opacity 75ms linear}.mdc-switch--selected:enabled:hover:not(:focus) .mdc-switch__ripple::after{background:var(--mat-slide-toggle-selected-hover-state-layer-color, var(--mat-sys-primary));opacity:var(--mat-slide-toggle-selected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity))}.mdc-switch--selected:enabled:focus .mdc-switch__ripple::after{background:var(--mat-slide-toggle-selected-focus-state-layer-color, var(--mat-sys-primary));opacity:var(--mat-slide-toggle-selected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity))}.mdc-switch--selected:enabled:active .mdc-switch__ripple::after{background:var(--mat-slide-toggle-selected-pressed-state-layer-color, var(--mat-sys-primary));opacity:var(--mat-slide-toggle-selected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));transition:opacity 75ms linear}.mdc-switch__icons{position:relative;height:100%;width:100%;z-index:1;transform:translateZ(0)}.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__icons{opacity:var(--mat-slide-toggle-disabled-unselected-icon-opacity, 0.38)}.mdc-switch--disabled.mdc-switch--selected .mdc-switch__icons{opacity:var(--mat-slide-toggle-disabled-selected-icon-opacity, 0.38)}.mdc-switch__icon{bottom:0;left:0;margin:auto;position:absolute;right:0;top:0;opacity:0;transition:opacity 30ms 0ms cubic-bezier(0.4, 0, 1, 1)}.mdc-switch--unselected .mdc-switch__icon{width:var(--mat-slide-toggle-unselected-icon-size, 16px);height:var(--mat-slide-toggle-unselected-icon-size, 16px);fill:var(--mat-slide-toggle-unselected-icon-color, var(--mat-sys-surface-variant))}.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__icon{fill:var(--mat-slide-toggle-disabled-unselected-icon-color, var(--mat-sys-surface-variant))}.mdc-switch--selected .mdc-switch__icon{width:var(--mat-slide-toggle-selected-icon-size, 16px);height:var(--mat-slide-toggle-selected-icon-size, 16px);fill:var(--mat-slide-toggle-selected-icon-color, var(--mat-sys-on-primary-container))}.mdc-switch--selected.mdc-switch--disabled .mdc-switch__icon{fill:var(--mat-slide-toggle-disabled-selected-icon-color, var(--mat-sys-on-surface))}.mdc-switch--selected .mdc-switch__icon--on,.mdc-switch--unselected .mdc-switch__icon--off{opacity:1;transition:opacity 45ms 30ms cubic-bezier(0, 0, 0.2, 1)}.mat-mdc-slide-toggle{-webkit-user-select:none;user-select:none;display:inline-block;-webkit-tap-highlight-color:rgba(0,0,0,0);outline:0}.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple,.mat-mdc-slide-toggle .mdc-switch__ripple::after{top:0;left:0;right:0;bottom:0;position:absolute;border-radius:50%;pointer-events:none}.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple:not(:empty),.mat-mdc-slide-toggle .mdc-switch__ripple::after:not(:empty){transform:translateZ(0)}.mat-mdc-slide-toggle.mat-mdc-slide-toggle-focused .mat-focus-indicator::before{content:""}.mat-mdc-slide-toggle .mat-internal-form-field{color:var(--mat-slide-toggle-label-text-color, var(--mat-sys-on-surface));font-family:var(--mat-slide-toggle-label-text-font, var(--mat-sys-body-medium-font));line-height:var(--mat-slide-toggle-label-text-line-height, var(--mat-sys-body-medium-line-height));font-size:var(--mat-slide-toggle-label-text-size, var(--mat-sys-body-medium-size));letter-spacing:var(--mat-slide-toggle-label-text-tracking, var(--mat-sys-body-medium-tracking));font-weight:var(--mat-slide-toggle-label-text-weight, var(--mat-sys-body-medium-weight))}.mat-mdc-slide-toggle .mat-ripple-element{opacity:.12}.mat-mdc-slide-toggle .mat-focus-indicator::before{border-radius:50%}.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle-track,.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__icon,.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::before,.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::after,.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::before,.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::after{transition:none}.mat-mdc-slide-toggle .mdc-switch:enabled+.mdc-label{cursor:pointer}.mat-mdc-slide-toggle .mdc-switch--disabled+label{color:var(--mat-slide-toggle-disabled-label-text-color, var(--mat-sys-on-surface))}.mat-mdc-slide-toggle-touch-target{position:absolute;top:50%;left:50%;height:var(--mat-slide-toggle-touch-target-size, 48px);width:100%;transform:translate(-50%, -50%);display:var(--mat-slide-toggle-touch-target-display, block)}[dir=rtl] .mat-mdc-slide-toggle-touch-target{left:auto;right:50%;transform:translate(50%, -50%)}\n']
    }]
  }], () => [], {
    _switchElement: [{
      type: ViewChild,
      args: ["switch"]
    }],
    name: [{
      type: Input
    }],
    id: [{
      type: Input
    }],
    labelPosition: [{
      type: Input
    }],
    ariaLabel: [{
      type: Input,
      args: ["aria-label"]
    }],
    ariaLabelledby: [{
      type: Input,
      args: ["aria-labelledby"]
    }],
    ariaDescribedby: [{
      type: Input,
      args: ["aria-describedby"]
    }],
    required: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    color: [{
      type: Input
    }],
    disabled: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    disableRipple: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    tabIndex: [{
      type: Input,
      args: [{
        transform: (value) => value == null ? 0 : numberAttribute(value)
      }]
    }],
    checked: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    hideIcon: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    disabledInteractive: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }],
    change: [{
      type: Output
    }],
    toggleChange: [{
      type: Output
    }]
  });
})();
var MatSlideToggleModule = class _MatSlideToggleModule {
  static \u0275fac = function MatSlideToggleModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatSlideToggleModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _MatSlideToggleModule,
    imports: [MatSlideToggle, MatCommonModule],
    exports: [MatSlideToggle, MatCommonModule]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    imports: [MatSlideToggle, MatCommonModule, MatCommonModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatSlideToggleModule, [{
    type: NgModule,
    args: [{
      imports: [MatSlideToggle, MatCommonModule],
      exports: [MatSlideToggle, MatCommonModule]
    }]
  }], null, null);
})();

// src/app/pages/operacoes/manutencao.service.ts
var ManutencaoService = class _ManutencaoService {
  http = inject(HttpClient);
  baseUrl = `${environment.url}/manutencao-usuarios`;
  listarUsuariosPorEmpresa(empresaId, page = 0, size = 10) {
    return this.http.get(`${this.baseUrl}/empresa/${empresaId}?page=${page}&size=${size}`);
  }
  // Cadastrar Produtor com Keycloak e Contrato (Perfil)
  cadastrarProdutor(dados, perfilId) {
    const param = perfilId ? `?perfilId=${perfilId}` : "";
    return this.http.post(`${this.baseUrl}/produtor${param}`, dados);
  }
  // Atualizar dados e status do usuário
  atualizarUsuario(id, nomeCompleto, ativo, perfilId, empresaId) {
    let params = `?nomeCompleto=${encodeURIComponent(nomeCompleto)}&ativo=${ativo}`;
    if (perfilId)
      params += `&perfilId=${perfilId}`;
    if (empresaId)
      params += `&empresaId=${empresaId}`;
    return this.http.put(`${this.baseUrl}/${id}${params}`, {});
  }
  // Cadastrar Empresa (Admin)
  cadastrarEmpresa(empresa) {
    const payload = {
      razaoSocial: empresa.razaoSocial,
      cnpj: empresa.cnpj,
      enderecos: empresa.enderecos?.map((e) => ({
        cep: e.cep,
        logradouro: e.logradouro,
        numero: e.numero,
        complemento: e.complemento,
        bairro: e.bairro,
        cidade: e.cidade,
        estado: e.estado
      })) || [],
      telefones: empresa.telefones?.map((t) => ({
        ddd: t.ddd,
        numero: t.numero,
        tipo: t.tipo || "COMERCIAL"
      })) || []
    };
    return this.http.post(`${this.baseUrl}/empresas`, payload);
  }
  atualizarEmpresa(id, empresa) {
    const payload = {
      razaoSocial: empresa.razaoSocial,
      cnpj: empresa.cnpj,
      enderecos: empresa.enderecos?.map((e) => ({
        cep: e.cep,
        logradouro: e.logradouro,
        numero: e.numero,
        complemento: e.complemento,
        bairro: e.bairro,
        cidade: e.cidade,
        estado: e.estado
      })) || [],
      telefones: empresa.telefones?.map((t) => ({
        ddd: t.ddd,
        numero: t.numero,
        tipo: t.tipo || "COMERCIAL"
      })) || []
    };
    return this.http.put(`${this.baseUrl}/empresas/${id}`, payload);
  }
  // Listar Perfis (Contratos) - Ajuste para o endpoint do seu projeto se necessário
  listarPerfis() {
    return this.http.get(`${environment.url}/perfis-modulos/perfis`);
  }
  listarEmpresasPaginated(page = 0, size = 10) {
    return this.http.get(`${this.baseUrl}/empresas?page=${page}&size=${size}`);
  }
  buscarEmpresaPorCnpj(cnpj) {
    return this.http.get(`${this.baseUrl}/empresas/buscar?cnpj=${cnpj}`);
  }
  cadastrarModulo(modulo) {
    return this.http.post(`${this.baseUrl}/modulos`, modulo);
  }
  static \u0275fac = function ManutencaoService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ManutencaoService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ManutencaoService, factory: _ManutencaoService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ManutencaoService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/shared/util/mascaras.util.ts
var MascaraUtils = class {
  /**
   * Aplica máscara dinâmica para CPF (11 dígitos) ou CNPJ (14 dígitos)
   */
  static aplicarCpfCnpj(valor) {
    const apenasDigitos = valor.replace(/\D/g, "");
    if (apenasDigitos.length <= 11) {
      let v = apenasDigitos.substring(0, 11);
      v = v.replace(/(\d{3})(\d)/, "$1.$2");
      v = v.replace(/(\d{3})(\d)/, "$1.$2");
      v = v.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
      return v;
    } else {
      let v = apenasDigitos.substring(0, 14);
      v = v.replace(/^(\d{2})(\d)/, "$1.$2");
      v = v.replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3");
      v = v.replace(/\.(\d{3})(\d)/, ".$1/$2");
      v = v.replace(/(\d{4})(\d{1,2})$/, "$1-$2");
      return v;
    }
  }
  /**
   * Aplica máscara fixa de CNPJ (00.000.000/0000-00)
   */
  static aplicarCnpj(valor) {
    let v = valor.replace(/\D/g, "").substring(0, 14);
    v = v.replace(/^(\d{2})(\d)/, "$1.$2");
    v = v.replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3");
    v = v.replace(/\.(\d{3})(\d)/, ".$1/$2");
    v = v.replace(/(\d{4})(\d{1,2})$/, "$1-$2");
    return v;
  }
  /**
   * Aplica máscara de Telefone ((00) 00000-0000 ou (00) 0000-0000)
   */
  static aplicarTelefone(valor) {
    let v = valor.replace(/\D/g, "").substring(0, 11);
    if (v.length > 10) {
      v = v.replace(/^(\d{2})(\d{5})(\d{4}).*/, "($1) $2-$3");
    } else if (v.length > 6) {
      v = v.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, "($1) $2-$3");
    } else if (v.length > 2) {
      v = v.replace(/^(\d{2})(\d{0,5})/, "($1) $2");
    } else if (v.length > 0) {
      v = v.replace(/^(\d*)/, "($1");
    }
    return v;
  }
};

// src/app/pages/operacoes/components/manutencao-usuario/manutencao-usuario.ts
var _c02 = () => [5, 10, 25];
var _forTrack0 = ($index, $item) => $item.id;
function ManutencaoUsuarioComponent_th_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 18);
    \u0275\u0275text(1, " Nome ");
    \u0275\u0275elementEnd();
  }
}
function ManutencaoUsuarioComponent_td_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r1.nome, " ");
  }
}
function ManutencaoUsuarioComponent_th_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 18);
    \u0275\u0275text(1, " E-mail ");
    \u0275\u0275elementEnd();
  }
}
function ManutencaoUsuarioComponent_td_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r2.email, " ");
  }
}
function ManutencaoUsuarioComponent_th_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 18);
    \u0275\u0275text(1, " Tipo ");
    \u0275\u0275elementEnd();
  }
}
function ManutencaoUsuarioComponent_td_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r3.tipo, " ");
  }
}
function ManutencaoUsuarioComponent_th_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 18);
    \u0275\u0275text(1, " Empresa ");
    \u0275\u0275elementEnd();
  }
}
function ManutencaoUsuarioComponent_td_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (element_r4.empresa == null ? null : element_r4.empresa.razaoSocial) || "N/A", " ");
  }
}
function ManutencaoUsuarioComponent_th_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 18);
    \u0275\u0275text(1, " CpfCnpj ");
    \u0275\u0275elementEnd();
  }
}
function ManutencaoUsuarioComponent_td_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r5.cpfCnpj || "N/A", " ");
  }
}
function ManutencaoUsuarioComponent_th_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 18);
    \u0275\u0275text(1, " Contrato ");
    \u0275\u0275elementEnd();
  }
}
function ManutencaoUsuarioComponent_td_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", (element_r6.perfil == null ? null : element_r6.perfil.nome) || "Sem Contrato", " ");
  }
}
function ManutencaoUsuarioComponent_th_29_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 18);
    \u0275\u0275text(1, " Status ");
    \u0275\u0275elementEnd();
  }
}
function ManutencaoUsuarioComponent_td_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 19)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const element_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", element_r7.ativo !== false ? "#4caf50" : "#f44336");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r7.ativo !== false ? "Ativo" : "Inativo", " ");
  }
}
function ManutencaoUsuarioComponent_th_32_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 18);
    \u0275\u0275text(1, " A\xE7\xF5es ");
    \u0275\u0275elementEnd();
  }
}
function ManutencaoUsuarioComponent_td_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 19)(1, "button", 20);
    \u0275\u0275listener("click", function ManutencaoUsuarioComponent_td_33_Template_button_click_1_listener() {
      const element_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r9 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r9.abrirEdicao(element_r9));
    });
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3, "manage_accounts");
    \u0275\u0275elementEnd()()();
  }
}
function ManutencaoUsuarioComponent_tr_34_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 21);
  }
}
function ManutencaoUsuarioComponent_tr_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 22);
  }
}
function ManutencaoUsuarioComponent_Conditional_37_div_8_mat_form_field_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-form-field", 31)(1, "mat-label");
    \u0275\u0275text(2, "Sobrenome");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 40);
    \u0275\u0275twoWayListener("ngModelChange", function ManutencaoUsuarioComponent_Conditional_37_div_8_mat_form_field_5_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r14);
      const u_r13 = \u0275\u0275nextContext().ngIf;
      \u0275\u0275twoWayBindingSet(u_r13.sobrenome, $event) || (u_r13.sobrenome = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const u_r13 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", u_r13.sobrenome);
  }
}
function ManutencaoUsuarioComponent_Conditional_37_div_8_mat_form_field_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-form-field", 31)(1, "mat-label");
    \u0275\u0275text(2, "Username (Keycloak)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 40);
    \u0275\u0275twoWayListener("ngModelChange", function ManutencaoUsuarioComponent_Conditional_37_div_8_mat_form_field_6_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r15);
      const u_r13 = \u0275\u0275nextContext().ngIf;
      \u0275\u0275twoWayBindingSet(u_r13.username, $event) || (u_r13.username = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const u_r13 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", u_r13.username);
  }
}
function ManutencaoUsuarioComponent_Conditional_37_div_8_mat_form_field_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-form-field", 31)(1, "mat-label");
    \u0275\u0275text(2, "Senha Tempor\xE1ria/Inicial");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "input", 41);
    \u0275\u0275twoWayListener("ngModelChange", function ManutencaoUsuarioComponent_Conditional_37_div_8_mat_form_field_15_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r16);
      const u_r13 = \u0275\u0275nextContext().ngIf;
      \u0275\u0275twoWayBindingSet(u_r13.password, $event) || (u_r13.password = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const u_r13 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", u_r13.password);
  }
}
function ManutencaoUsuarioComponent_Conditional_37_div_8_For_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 38);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const perfil_r17 = ctx.$implicit;
    \u0275\u0275property("value", perfil_r17.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(perfil_r17.nome);
  }
}
function ManutencaoUsuarioComponent_Conditional_37_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 30)(1, "mat-form-field", 31)(2, "mat-label");
    \u0275\u0275text(3, "Nome");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 32);
    \u0275\u0275twoWayListener("ngModelChange", function ManutencaoUsuarioComponent_Conditional_37_div_8_Template_input_ngModelChange_4_listener($event) {
      const u_r13 = \u0275\u0275restoreView(_r12).ngIf;
      \u0275\u0275twoWayBindingSet(u_r13.nome, $event) || (u_r13.nome = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(5, ManutencaoUsuarioComponent_Conditional_37_div_8_mat_form_field_5_Template, 4, 1, "mat-form-field", 33)(6, ManutencaoUsuarioComponent_Conditional_37_div_8_mat_form_field_6_Template, 4, 1, "mat-form-field", 33);
    \u0275\u0275elementStart(7, "mat-form-field", 31)(8, "mat-label");
    \u0275\u0275text(9, "E-mail");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "input", 34);
    \u0275\u0275twoWayListener("ngModelChange", function ManutencaoUsuarioComponent_Conditional_37_div_8_Template_input_ngModelChange_10_listener($event) {
      const u_r13 = \u0275\u0275restoreView(_r12).ngIf;
      \u0275\u0275twoWayBindingSet(u_r13.email, $event) || (u_r13.email = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "mat-form-field", 31)(12, "mat-label");
    \u0275\u0275text(13, "CPF ou CNPJ do Produtor");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "input", 35);
    \u0275\u0275listener("input", function ManutencaoUsuarioComponent_Conditional_37_div_8_Template_input_input_14_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r9 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r9.onCpfCnpjInput($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(15, ManutencaoUsuarioComponent_Conditional_37_div_8_mat_form_field_15_Template, 4, 1, "mat-form-field", 33);
    \u0275\u0275elementStart(16, "mat-form-field", 31)(17, "mat-label");
    \u0275\u0275text(18, "CNPJ da Empresa");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "input", 36);
    \u0275\u0275listener("input", function ManutencaoUsuarioComponent_Conditional_37_div_8_Template_input_input_19_listener($event) {
      \u0275\u0275restoreView(_r12);
      const ctx_r9 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r9.onCnpjEmpresaInput($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "mat-form-field", 31)(21, "mat-label");
    \u0275\u0275text(22, "Contrato (Perfil)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "mat-select", 37);
    \u0275\u0275twoWayListener("ngModelChange", function ManutencaoUsuarioComponent_Conditional_37_div_8_Template_mat_select_ngModelChange_23_listener($event) {
      const u_r13 = \u0275\u0275restoreView(_r12).ngIf;
      \u0275\u0275twoWayBindingSet(u_r13.perfilId, $event) || (u_r13.perfilId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(24, "mat-option", 38);
    \u0275\u0275text(25, "Nenhum");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(26, ManutencaoUsuarioComponent_Conditional_37_div_8_For_27_Template, 2, 2, "mat-option", 38, _forTrack0);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "div", 39)(29, "label");
    \u0275\u0275text(30, "Status do Usu\xE1rio:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "mat-slide-toggle", 37);
    \u0275\u0275twoWayListener("ngModelChange", function ManutencaoUsuarioComponent_Conditional_37_div_8_Template_mat_slide_toggle_ngModelChange_31_listener($event) {
      const u_r13 = \u0275\u0275restoreView(_r12).ngIf;
      \u0275\u0275twoWayBindingSet(u_r13.ativo, $event) || (u_r13.ativo = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275text(32);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const u_r13 = ctx.ngIf;
    const ctx_r9 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", u_r13.nome);
    \u0275\u0275property("readonly", ctx_r9.modoEdicao());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r9.modoEdicao());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r9.modoEdicao());
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", u_r13.email);
    \u0275\u0275property("readonly", ctx_r9.modoEdicao());
    \u0275\u0275advance(4);
    \u0275\u0275property("value", u_r13.cpfCnpj || "")("readonly", ctx_r9.modoEdicao());
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r9.modoEdicao());
    \u0275\u0275advance(4);
    \u0275\u0275property("value", u_r13.cnpjEmpresa || "");
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", u_r13.perfilId);
    \u0275\u0275advance();
    \u0275\u0275property("value", null);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r9.listaPerfis());
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", u_r13.ativo);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", u_r13.ativo !== false ? "Ativo" : "Inativo", " ");
  }
}
function ManutencaoUsuarioComponent_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 23);
    \u0275\u0275listener("click", function ManutencaoUsuarioComponent_Conditional_37_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r9 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r9.fecharActionbar());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(1, "div", 24)(2, "div", 25)(3, "h3");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 26);
    \u0275\u0275listener("click", function ManutencaoUsuarioComponent_Conditional_37_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r9 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r9.fecharActionbar());
    });
    \u0275\u0275elementStart(6, "mat-icon");
    \u0275\u0275text(7, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(8, ManutencaoUsuarioComponent_Conditional_37_div_8_Template, 33, 14, "div", 27);
    \u0275\u0275elementStart(9, "div", 28)(10, "button", 29);
    \u0275\u0275listener("click", function ManutencaoUsuarioComponent_Conditional_37_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r9 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r9.fecharActionbar());
    });
    \u0275\u0275text(11, "Cancelar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 2);
    \u0275\u0275listener("click", function ManutencaoUsuarioComponent_Conditional_37_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r9 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r9.salvar());
    });
    \u0275\u0275text(13);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r9 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r9.modoEdicao() ? "Editar Usu\xE1rio" : "Cadastrar Novo Produtor");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r9.usuarioSelecionado());
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" ", ctx_r9.modoEdicao() ? "Salvar Altera\xE7\xF5es" : "Criar Produtor", " ");
  }
}
var ManutencaoUsuarioComponent = class _ManutencaoUsuarioComponent {
  manutencaoService = inject(ManutencaoService);
  pessoaService = inject(PessoaService);
  alertaService = inject(AlertService);
  displayedColumns = ["nome", "email", "tipo", "cpfCnpj", "empresa", "perfil", "acoes"];
  dataSource = signal([], ...ngDevMode ? [{ debugName: "dataSource" }] : []);
  totalElements = signal(0, ...ngDevMode ? [{ debugName: "totalElements" }] : []);
  pageSize = signal(10, ...ngDevMode ? [{ debugName: "pageSize" }] : []);
  pageIndex = signal(0, ...ngDevMode ? [{ debugName: "pageIndex" }] : []);
  drawerAberto = signal(false, ...ngDevMode ? [{ debugName: "drawerAberto" }] : []);
  modoEdicao = signal(true, ...ngDevMode ? [{ debugName: "modoEdicao" }] : []);
  usuarioSelecionado = signal({
    nome: "",
    sobrenome: "",
    email: "",
    username: "",
    password: "",
    cnpjEmpresa: "",
    perfilId: null,
    empresaId: null,
    ativo: true
  }, ...ngDevMode ? [{ debugName: "usuarioSelecionado" }] : []);
  listaPerfis = signal([], ...ngDevMode ? [{ debugName: "listaPerfis" }] : []);
  ngOnInit() {
    this.carregarUsuarios();
    this.carregarPerfis();
  }
  carregarUsuarios(page = 0, size = 10) {
    const empresaId = this.pessoaService.produtorAtual()?.empresa?.id;
    if (!empresaId)
      return;
    this.manutencaoService.listarUsuariosPorEmpresa(empresaId, page, size).subscribe({
      next: (res) => {
        this.dataSource.set(res.content);
        this.totalElements.set(res.totalElements);
      },
      error: (err) => console.error("Erro ao buscar usu\xE1rios:", err)
    });
  }
  carregarPerfis() {
    this.manutencaoService.listarPerfis().subscribe({
      next: (res) => {
        const perfisProdutor = res.filter((p) => !p.codigo?.includes("ANALISTA") && !p.codigo?.includes("ADMIN"));
        this.listaPerfis.set(perfisProdutor.length ? perfisProdutor : res);
      },
      error: (error) => {
        console.log(error);
        this.alertaService.error(error.message.detail);
      }
    });
  }
  mudarPagina(event) {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
    this.carregarUsuarios(event.pageIndex, event.pageSize);
  }
  abrirNovoCadastro() {
    this.modoEdicao.set(false);
    this.usuarioSelecionado.set({
      nome: "",
      sobrenome: "",
      username: "",
      email: "",
      password: "",
      cpfCnpj: "",
      cnpjEmpresa: "",
      perfilId: null,
      ativo: true
    });
    this.drawerAberto.set(true);
  }
  abrirEdicao(pessoa) {
    this.modoEdicao.set(true);
    this.usuarioSelecionado.set(__spreadProps(__spreadValues({}, pessoa), {
      cpfCnpj: pessoa.cpfCnpj || pessoa.cpf || "",
      cnpjEmpresa: pessoa.empresa?.cnpj || ""
    }));
    this.drawerAberto.set(true);
  }
  onCnpjEmpresaInput(event) {
    const valor = event.target.value.replace(/\D/g, "");
    this.usuarioSelecionado.update((u) => __spreadProps(__spreadValues({}, u), { cnpjEmpresa: valor }));
    if (valor.length >= 5) {
      this.manutencaoService.buscarEmpresaPorCnpj(valor).subscribe({
        next: (empresa) => {
          if (!empresa) {
            this.alertaService.warning("Empresa n\xE3o cadastrada.");
          } else {
            this.alertaService.warning(`Empresa encontrada: ${empresa.razaoSocial}`);
          }
        },
        error: () => {
          this.alertaService.error(`Empresa n\xE3o cadastrada no sistema`);
        }
      });
    }
  }
  fecharActionbar() {
    this.drawerAberto.set(false);
  }
  salvar() {
    const dados = this.usuarioSelecionado();
    const idEmpresa = dados.empresa?.id;
    if (this.modoEdicao()) {
      this.manutencaoService.atualizarUsuario(dados.id, dados.nome, dados.ativo, dados.perfilId, idEmpresa).subscribe({
        next: () => {
          this.alertaService.success("Usu\xE1rio atualizado com sucesso!");
          this.fecharActionbar();
          this.carregarUsuarios(this.pageIndex(), this.pageSize());
        },
        error: (err) => {
          const mensagemErro = err.error?.detail || err.error?.message || "Erro ao atualizar usu\xE1rio.";
          this.alertaService.error(mensagemErro);
        }
      });
    } else {
      const payload = {
        username: dados.username || dados.email,
        email: dados.email,
        firstName: dados.nome,
        lastName: dados.sobrenome || "",
        password: dados.password,
        cpfCnpj: dados.cpfCnpj,
        cnpjEmpresa: dados.cnpjEmpresa
      };
      this.manutencaoService.cadastrarProdutor(payload, dados.perfilId).subscribe({
        next: () => {
          this.alertaService.success("Produtor cadastrado com sucesso!");
          this.fecharActionbar();
          this.carregarUsuarios(this.pageIndex(), this.pageSize());
        },
        error: (err) => {
          const mensagemErro = err.error?.detail || err.error?.message || "Erro ao cadastrar produtor.";
          this.alertaService.error(mensagemErro);
        }
      });
    }
  }
  onCpfCnpjInput(event) {
    const valorFormatado = MascaraUtils.aplicarCpfCnpj(event.target.value);
    this.usuarioSelecionado.update((u) => __spreadProps(__spreadValues({}, u), { cpfCnpj: valorFormatado }));
  }
  static \u0275fac = function ManutencaoUsuarioComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ManutencaoUsuarioComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ManutencaoUsuarioComponent, selectors: [["app-manutencao-usuario"]], decls: 38, vars: 8, consts: [[1, "usuarios-container"], [1, "header-action-row", 2, "display", "flex", "justify-content", "space-between", "align-items", "center", "margin-bottom", "20px"], ["mat-flat-button", "", "color", "primary", 3, "click"], [1, "table-card"], ["mat-table", "", 1, "mat-elevation-z8", 3, "dataSource"], ["matColumnDef", "nome"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "email"], ["matColumnDef", "tipo"], ["matColumnDef", "empresa"], ["matColumnDef", "cpfCnpj"], ["matColumnDef", "perfil"], ["matColumnDef", "status"], ["matColumnDef", "acoes"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], [3, "page", "length", "pageSize", "pageSizeOptions"], ["mat-header-cell", ""], ["mat-cell", ""], ["mat-icon-button", "", "color", "primary", "matTooltip", "Editar Usu\xE1rio", 3, "click"], ["mat-header-row", ""], ["mat-row", ""], [1, "drawer-backdrop", 3, "click"], [1, "action-bar", "drawer-open"], [1, "drawer-header"], ["mat-icon-button", "", 3, "click"], ["class", "drawer-body", 4, "ngIf"], [1, "drawer-footer"], ["mat-stroked-button", "", 3, "click"], [1, "drawer-body"], ["appearance", "outline", 1, "full-width"], ["matInput", "", "placeholder", "Nome completo ou primeiro nome", 3, "ngModelChange", "ngModel", "readonly"], ["appearance", "outline", "class", "full-width", 4, "ngIf"], ["matInput", "", 3, "ngModelChange", "ngModel", "readonly"], ["matInput", "", "placeholder", "000.000.000-00", "maxlength", "18", 3, "input", "value", "readonly"], ["matInput", "", "placeholder", "00.000.000/0000-00", "maxlength", "18", 3, "input", "value"], [3, "ngModelChange", "ngModel"], [3, "value"], [1, "toggle-container"], ["matInput", "", 3, "ngModelChange", "ngModel"], ["matInput", "", "type", "password", 3, "ngModelChange", "ngModel"]], template: function ManutencaoUsuarioComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2");
      \u0275\u0275text(3, "Gest\xE3o de Usu\xE1rios da Empresa");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "button", 2);
      \u0275\u0275listener("click", function ManutencaoUsuarioComponent_Template_button_click_4_listener() {
        return ctx.abrirNovoCadastro();
      });
      \u0275\u0275elementStart(5, "mat-icon");
      \u0275\u0275text(6, "person_add");
      \u0275\u0275elementEnd();
      \u0275\u0275text(7, " Novo Produtor ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "div", 3)(9, "table", 4);
      \u0275\u0275elementContainerStart(10, 5);
      \u0275\u0275template(11, ManutencaoUsuarioComponent_th_11_Template, 2, 0, "th", 6)(12, ManutencaoUsuarioComponent_td_12_Template, 2, 1, "td", 7);
      \u0275\u0275elementContainerEnd();
      \u0275\u0275elementContainerStart(13, 8);
      \u0275\u0275template(14, ManutencaoUsuarioComponent_th_14_Template, 2, 0, "th", 6)(15, ManutencaoUsuarioComponent_td_15_Template, 2, 1, "td", 7);
      \u0275\u0275elementContainerEnd();
      \u0275\u0275elementContainerStart(16, 9);
      \u0275\u0275template(17, ManutencaoUsuarioComponent_th_17_Template, 2, 0, "th", 6)(18, ManutencaoUsuarioComponent_td_18_Template, 2, 1, "td", 7);
      \u0275\u0275elementContainerEnd();
      \u0275\u0275elementContainerStart(19, 10);
      \u0275\u0275template(20, ManutencaoUsuarioComponent_th_20_Template, 2, 0, "th", 6)(21, ManutencaoUsuarioComponent_td_21_Template, 2, 1, "td", 7);
      \u0275\u0275elementContainerEnd();
      \u0275\u0275elementContainerStart(22, 11);
      \u0275\u0275template(23, ManutencaoUsuarioComponent_th_23_Template, 2, 0, "th", 6)(24, ManutencaoUsuarioComponent_td_24_Template, 2, 1, "td", 7);
      \u0275\u0275elementContainerEnd();
      \u0275\u0275elementContainerStart(25, 12);
      \u0275\u0275template(26, ManutencaoUsuarioComponent_th_26_Template, 2, 0, "th", 6)(27, ManutencaoUsuarioComponent_td_27_Template, 2, 1, "td", 7);
      \u0275\u0275elementContainerEnd();
      \u0275\u0275elementContainerStart(28, 13);
      \u0275\u0275template(29, ManutencaoUsuarioComponent_th_29_Template, 2, 0, "th", 6)(30, ManutencaoUsuarioComponent_td_30_Template, 3, 3, "td", 7);
      \u0275\u0275elementContainerEnd();
      \u0275\u0275elementContainerStart(31, 14);
      \u0275\u0275template(32, ManutencaoUsuarioComponent_th_32_Template, 2, 0, "th", 6)(33, ManutencaoUsuarioComponent_td_33_Template, 4, 0, "td", 7);
      \u0275\u0275elementContainerEnd();
      \u0275\u0275template(34, ManutencaoUsuarioComponent_tr_34_Template, 1, 0, "tr", 15)(35, ManutencaoUsuarioComponent_tr_35_Template, 1, 0, "tr", 16);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(36, "mat-paginator", 17);
      \u0275\u0275listener("page", function ManutencaoUsuarioComponent_Template_mat_paginator_page_36_listener($event) {
        return ctx.mudarPagina($event);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(37, ManutencaoUsuarioComponent_Conditional_37_Template, 14, 3);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(9);
      \u0275\u0275property("dataSource", ctx.dataSource());
      \u0275\u0275advance(25);
      \u0275\u0275property("matHeaderRowDef", ctx.displayedColumns);
      \u0275\u0275advance();
      \u0275\u0275property("matRowDefColumns", ctx.displayedColumns);
      \u0275\u0275advance();
      \u0275\u0275property("length", ctx.totalElements())("pageSize", ctx.pageSize())("pageSizeOptions", \u0275\u0275pureFunction0(7, _c02));
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.drawerAberto() ? 37 : -1);
    }
  }, dependencies: [CommonModule, NgIf, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, MatTableModule, MatTable, MatHeaderCellDef, MatHeaderRowDef, MatColumnDef, MatCellDef, MatRowDef, MatHeaderCell, MatCell, MatHeaderRow, MatRow, MatPaginatorModule, MatPaginator, MatButtonModule, MatButton, MatIconButton, MatIconModule, MatIcon, MatTooltipModule, MatTooltip, MatFormFieldModule, MatFormField, MatLabel, MatInputModule, MatInput, MatSelectModule, MatSelect, MatOption, MatSlideToggleModule, MatSlideToggle], styles: ["\n\n.usuarios-container[_ngcontent-%COMP%] {\n  padding: 24px;\n  color: #ffffff;\n}\n.usuarios-container[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-family: var(--font-display);\n  margin-bottom: 20px;\n  color: var(--lima);\n}\n.usuarios-container[_ngcontent-%COMP%]   .table-card[_ngcontent-%COMP%] {\n  background: var(--carbon-2);\n  border: 1px solid var(--white-12);\n  border-radius: 12px;\n  overflow: hidden;\n}\n.usuarios-container[_ngcontent-%COMP%]   .table-card[_ngcontent-%COMP%]   table[_ngcontent-%COMP%] {\n  width: 100%;\n  background: transparent !important;\n  color: #ffffff !important;\n}\n.usuarios-container[_ngcontent-%COMP%]   .table-card[_ngcontent-%COMP%]   table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  color: var(--lima) !important;\n  font-weight: 700;\n}\n.usuarios-container[_ngcontent-%COMP%]   .table-card[_ngcontent-%COMP%]   table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  border-bottom: 1px solid var(--white-08);\n  color: var(--white-80);\n}\n.usuarios-container[_ngcontent-%COMP%]   .table-card[_ngcontent-%COMP%]   mat-paginator[_ngcontent-%COMP%] {\n  background: transparent !important;\n  color: #ffffff !important;\n}\n.usuarios-container[_ngcontent-%COMP%] {\n  padding: 24px;\n  color: #ffffff;\n  position: relative;\n}\n.usuarios-container[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-family: var(--font-display);\n  margin-bottom: 20px;\n  color: var(--lima);\n}\n.usuarios-container[_ngcontent-%COMP%]   .table-card[_ngcontent-%COMP%] {\n  background: var(--carbon-2);\n  border: 1px solid var(--white-12);\n  border-radius: 12px;\n  overflow: hidden;\n}\n.usuarios-container[_ngcontent-%COMP%]   .table-card[_ngcontent-%COMP%]   table[_ngcontent-%COMP%] {\n  width: 100%;\n  background: transparent !important;\n  color: #ffffff !important;\n}\n.usuarios-container[_ngcontent-%COMP%]   .table-card[_ngcontent-%COMP%]   table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  color: var(--lima) !important;\n  font-weight: 700;\n}\n.usuarios-container[_ngcontent-%COMP%]   .table-card[_ngcontent-%COMP%]   table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  border-bottom: 1px solid var(--white-08);\n  color: var(--white-80);\n}\n.usuarios-container[_ngcontent-%COMP%]   .table-card[_ngcontent-%COMP%]   mat-paginator[_ngcontent-%COMP%] {\n  background: transparent !important;\n  color: #ffffff !important;\n}\n.drawer-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100vw;\n  height: 100vh;\n  background: rgba(0, 0, 0, 0.6);\n  z-index: 1000;\n  -webkit-backdrop-filter: blur(2px);\n  backdrop-filter: blur(2px);\n}\n.action-bar[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  right: 0;\n  width: 420px;\n  height: 100vh;\n  background: var(--carbon-1, #122017);\n  border-left: 1px solid var(--white-12);\n  box-shadow: -5px 0 25px rgba(0, 0, 0, 0.5);\n  z-index: 1001;\n  display: flex;\n  flex-direction: column;\n  animation: _ngcontent-%COMP%_slideInRight 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);\n}\n.action-bar[_ngcontent-%COMP%]   .drawer-header[_ngcontent-%COMP%] {\n  padding: 20px 24px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  border-bottom: 1px solid var(--white-08);\n}\n.action-bar[_ngcontent-%COMP%]   .drawer-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  color: var(--lima);\n  font-size: 1.25rem;\n}\n.action-bar[_ngcontent-%COMP%]   .drawer-header[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  color: var(--white-70);\n}\n.action-bar[_ngcontent-%COMP%]   .drawer-body[_ngcontent-%COMP%] {\n  padding: 24px;\n  flex: 1;\n  overflow-y: auto;\n}\n.action-bar[_ngcontent-%COMP%]   .drawer-body[_ngcontent-%COMP%]   .full-width[_ngcontent-%COMP%] {\n  width: 100%;\n  margin-bottom: 16px;\n}\n.action-bar[_ngcontent-%COMP%]   .drawer-body[_ngcontent-%COMP%]   .toggle-container[_ngcontent-%COMP%] {\n  margin-top: 12px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  background: rgba(255, 255, 255, 0.03);\n  padding: 12px 16px;\n  border-radius: 8px;\n  border: 1px solid var(--white-08);\n  color: var(--white-80);\n}\n.action-bar[_ngcontent-%COMP%]   .drawer-footer[_ngcontent-%COMP%] {\n  padding: 16px 24px;\n  border-top: 1px solid var(--white-08);\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  background: rgba(0, 0, 0, 0.2);\n}\n.action-bar[_ngcontent-%COMP%]   .drawer-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  border-radius: 6px;\n}\n@keyframes _ngcontent-%COMP%_slideInRight {\n  from {\n    transform: translateX(100%);\n  }\n  to {\n    transform: translateX(0);\n  }\n}\n/*# sourceMappingURL=manutencao-usuario.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ManutencaoUsuarioComponent, [{
    type: Component,
    args: [{ selector: "app-manutencao-usuario", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatTableModule,
      MatPaginatorModule,
      MatButtonModule,
      MatIconModule,
      MatTooltipModule,
      MatFormFieldModule,
      MatInputModule,
      MatSelectModule,
      MatSlideToggleModule
    ], template: `<div class="usuarios-container">\r
  <div class="header-action-row" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">\r
    <h2>Gest\xE3o de Usu\xE1rios da Empresa</h2>\r
    <button mat-flat-button color="primary" (click)="abrirNovoCadastro()">\r
      <mat-icon>person_add</mat-icon> Novo Produtor\r
    </button>\r
  </div>\r
\r
  <div class="table-card">\r
    <table mat-table [dataSource]="dataSource()" class="mat-elevation-z8">\r
\r
      <ng-container matColumnDef="nome">\r
        <th mat-header-cell *matHeaderCellDef> Nome </th>\r
        <td mat-cell *matCellDef="let element"> {{element.nome}} </td>\r
      </ng-container>\r
\r
      <ng-container matColumnDef="email">\r
        <th mat-header-cell *matHeaderCellDef> E-mail </th>\r
        <td mat-cell *matCellDef="let element"> {{element.email}} </td>\r
      </ng-container>\r
\r
      <ng-container matColumnDef="tipo">\r
        <th mat-header-cell *matHeaderCellDef> Tipo </th>\r
        <td mat-cell *matCellDef="let element"> {{element.tipo}} </td>\r
      </ng-container>\r
\r
      <ng-container matColumnDef="empresa">\r
        <th mat-header-cell *matHeaderCellDef> Empresa </th>\r
        <td mat-cell *matCellDef="let element"> {{element.empresa?.razaoSocial || 'N/A'}} </td>\r
      </ng-container>\r
\r
      <ng-container matColumnDef="cpfCnpj">\r
        <th mat-header-cell *matHeaderCellDef> CpfCnpj </th>\r
        <td mat-cell *matCellDef="let element"> {{element.cpfCnpj || 'N/A'}} </td>\r
      </ng-container>\r
\r
      <ng-container matColumnDef="perfil">\r
        <th mat-header-cell *matHeaderCellDef> Contrato </th>\r
        <td mat-cell *matCellDef="let element"> {{element.perfil?.nome || 'Sem Contrato'}} </td>\r
      </ng-container>\r
\r
      <ng-container matColumnDef="status">\r
        <th mat-header-cell *matHeaderCellDef> Status </th>\r
        <td mat-cell *matCellDef="let element">\r
          <span [style.color]="element.ativo !== false ? '#4caf50' : '#f44336'">\r
            {{ element.ativo !== false ? 'Ativo' : 'Inativo' }}\r
          </span>\r
        </td>\r
      </ng-container>\r
\r
      <ng-container matColumnDef="acoes">\r
        <th mat-header-cell *matHeaderCellDef> A\xE7\xF5es </th>\r
        <td mat-cell *matCellDef="let element">\r
          <!-- \u{1F7E2} Corrigido para chamar abrirEdicao ou o nome correspondente no seu TS -->\r
          <button mat-icon-button color="primary" (click)="abrirEdicao(element)" matTooltip="Editar Usu\xE1rio">\r
            <mat-icon>manage_accounts</mat-icon>\r
          </button>\r
        </td>\r
      </ng-container>\r
\r
      <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>\r
      <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>\r
    </table>\r
\r
    <mat-paginator [length]="totalElements()"\r
                   [pageSize]="pageSize()"\r
                   [pageSizeOptions]="[5, 10, 25]"\r
                   (page)="mudarPagina($event)">\r
    </mat-paginator>\r
  </div>\r
\r
  <!-- ACTION BAR LATERAL -->\r
  @if (drawerAberto()) {\r
    <div class="drawer-backdrop" (click)="fecharActionbar()"></div>\r
    <div class="action-bar drawer-open">\r
      <div class="drawer-header">\r
        <h3>{{ modoEdicao() ? 'Editar Usu\xE1rio' : 'Cadastrar Novo Produtor' }}</h3>\r
        <button mat-icon-button (click)="fecharActionbar()">\r
          <mat-icon>close</mat-icon>\r
        </button>\r
      </div>\r
\r
      <div class="drawer-body" *ngIf="usuarioSelecionado() as u">\r
        <mat-form-field appearance="outline" class="full-width">\r
          <mat-label>Nome</mat-label>\r
          <input matInput [(ngModel)]="u.nome" [readonly]="modoEdicao()" placeholder="Nome completo ou primeiro nome">\r
        </mat-form-field>\r
\r
        <mat-form-field appearance="outline" class="full-width" *ngIf="!modoEdicao()">\r
          <mat-label>Sobrenome</mat-label>\r
          <input matInput [(ngModel)]="u.sobrenome">\r
        </mat-form-field>\r
\r
        <mat-form-field appearance="outline" class="full-width" *ngIf="!modoEdicao()">\r
          <mat-label>Username (Keycloak)</mat-label>\r
          <input matInput [(ngModel)]="u.username">\r
        </mat-form-field>\r
\r
        <mat-form-field appearance="outline" class="full-width">\r
          <mat-label>E-mail</mat-label>\r
          <input matInput [(ngModel)]="u.email" [readonly]="modoEdicao()">\r
        </mat-form-field>\r
\r
        <mat-form-field appearance="outline" class="full-width">\r
          <mat-label>CPF ou CNPJ do Produtor</mat-label>\r
          <input matInput\r
                 [value]="u.cpfCnpj || ''"\r
                 (input)="onCpfCnpjInput($event)"\r
                 [readonly]="modoEdicao()"\r
                 placeholder="000.000.000-00"\r
                 maxlength="18">\r
        </mat-form-field>\r
\r
        <mat-form-field appearance="outline" class="full-width" *ngIf="!modoEdicao()">\r
          <mat-label>Senha Tempor\xE1ria/Inicial</mat-label>\r
          <input matInput type="password" [(ngModel)]="u.password">\r
        </mat-form-field>\r
\r
        <!-- CNPJ da Empresa com M\xE1scara Fixa (Edit\xE1vel) -->\r
        <mat-form-field appearance="outline" class="full-width">\r
          <mat-label>CNPJ da Empresa</mat-label>\r
          <input matInput\r
                 [value]="u.cnpjEmpresa || ''"\r
                 (input)="onCnpjEmpresaInput($event)"\r
                 placeholder="00.000.000/0000-00"\r
                 maxlength="18">\r
        </mat-form-field>\r
\r
        <!-- Sele\xE7\xE3o de Contrato (Apenas perfis do tipo Produtor) -->\r
        <mat-form-field appearance="outline" class="full-width">\r
          <mat-label>Contrato (Perfil)</mat-label>\r
          <mat-select [(ngModel)]="u.perfilId">\r
            <mat-option [value]="null">Nenhum</mat-option>\r
            @for (perfil of listaPerfis(); track perfil.id) {\r
              <mat-option [value]="perfil.id">{{ perfil.nome }}</mat-option>\r
            }\r
          </mat-select>\r
        </mat-form-field>\r
\r
        <div class="toggle-container">\r
          <label>Status do Usu\xE1rio:</label>\r
          <mat-slide-toggle [(ngModel)]="u.ativo">\r
            {{ u.ativo !== false ? 'Ativo' : 'Inativo' }}\r
          </mat-slide-toggle>\r
        </div>\r
      </div>\r
\r
      <div class="drawer-footer">\r
        <button mat-stroked-button (click)="fecharActionbar()">Cancelar</button>\r
        <button mat-flat-button color="primary" (click)="salvar()">\r
          {{ modoEdicao() ? 'Salvar Altera\xE7\xF5es' : 'Criar Produtor' }}\r
        </button>\r
      </div>\r
    </div>\r
  }\r
</div>\r
`, styles: ["/* src/app/pages/operacoes/components/manutencao-usuario/manutencao-usuario.scss */\n.usuarios-container {\n  padding: 24px;\n  color: #ffffff;\n}\n.usuarios-container h2 {\n  font-family: var(--font-display);\n  margin-bottom: 20px;\n  color: var(--lima);\n}\n.usuarios-container .table-card {\n  background: var(--carbon-2);\n  border: 1px solid var(--white-12);\n  border-radius: 12px;\n  overflow: hidden;\n}\n.usuarios-container .table-card table {\n  width: 100%;\n  background: transparent !important;\n  color: #ffffff !important;\n}\n.usuarios-container .table-card table th {\n  color: var(--lima) !important;\n  font-weight: 700;\n}\n.usuarios-container .table-card table td {\n  border-bottom: 1px solid var(--white-08);\n  color: var(--white-80);\n}\n.usuarios-container .table-card mat-paginator {\n  background: transparent !important;\n  color: #ffffff !important;\n}\n.usuarios-container {\n  padding: 24px;\n  color: #ffffff;\n  position: relative;\n}\n.usuarios-container h2 {\n  font-family: var(--font-display);\n  margin-bottom: 20px;\n  color: var(--lima);\n}\n.usuarios-container .table-card {\n  background: var(--carbon-2);\n  border: 1px solid var(--white-12);\n  border-radius: 12px;\n  overflow: hidden;\n}\n.usuarios-container .table-card table {\n  width: 100%;\n  background: transparent !important;\n  color: #ffffff !important;\n}\n.usuarios-container .table-card table th {\n  color: var(--lima) !important;\n  font-weight: 700;\n}\n.usuarios-container .table-card table td {\n  border-bottom: 1px solid var(--white-08);\n  color: var(--white-80);\n}\n.usuarios-container .table-card mat-paginator {\n  background: transparent !important;\n  color: #ffffff !important;\n}\n.drawer-backdrop {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100vw;\n  height: 100vh;\n  background: rgba(0, 0, 0, 0.6);\n  z-index: 1000;\n  -webkit-backdrop-filter: blur(2px);\n  backdrop-filter: blur(2px);\n}\n.action-bar {\n  position: fixed;\n  top: 0;\n  right: 0;\n  width: 420px;\n  height: 100vh;\n  background: var(--carbon-1, #122017);\n  border-left: 1px solid var(--white-12);\n  box-shadow: -5px 0 25px rgba(0, 0, 0, 0.5);\n  z-index: 1001;\n  display: flex;\n  flex-direction: column;\n  animation: slideInRight 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);\n}\n.action-bar .drawer-header {\n  padding: 20px 24px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  border-bottom: 1px solid var(--white-08);\n}\n.action-bar .drawer-header h3 {\n  margin: 0;\n  color: var(--lima);\n  font-size: 1.25rem;\n}\n.action-bar .drawer-header button {\n  color: var(--white-70);\n}\n.action-bar .drawer-body {\n  padding: 24px;\n  flex: 1;\n  overflow-y: auto;\n}\n.action-bar .drawer-body .full-width {\n  width: 100%;\n  margin-bottom: 16px;\n}\n.action-bar .drawer-body .toggle-container {\n  margin-top: 12px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  background: rgba(255, 255, 255, 0.03);\n  padding: 12px 16px;\n  border-radius: 8px;\n  border: 1px solid var(--white-08);\n  color: var(--white-80);\n}\n.action-bar .drawer-footer {\n  padding: 16px 24px;\n  border-top: 1px solid var(--white-08);\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  background: rgba(0, 0, 0, 0.2);\n}\n.action-bar .drawer-footer button {\n  border-radius: 6px;\n}\n@keyframes slideInRight {\n  from {\n    transform: translateX(100%);\n  }\n  to {\n    transform: translateX(0);\n  }\n}\n/*# sourceMappingURL=manutencao-usuario.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ManutencaoUsuarioComponent, { className: "ManutencaoUsuarioComponent", filePath: "src/app/pages/operacoes/components/manutencao-usuario/manutencao-usuario.ts", lineNumber: 38 });
})();

// src/app/components/alert/app-alert.component.ts
function AppAlertComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 0)(1, "mat-icon");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 1);
    \u0275\u0275listener("click", function AppAlertComponent_Conditional_0_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.fechar.emit());
    });
    \u0275\u0275text(6, "\xD7");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r1.tipo());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.icone);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.mensagem());
  }
}
var AppAlertComponent = class _AppAlertComponent {
  mensagem = input("", ...ngDevMode ? [{ debugName: "mensagem" }] : []);
  tipo = input("success", ...ngDevMode ? [{ debugName: "tipo" }] : []);
  fechar = output();
  get icone() {
    switch (this.tipo()) {
      case "success":
        return "check_circle";
      case "error":
        return "error";
      case "warning":
        return "warning";
      default:
        return "info";
    }
  }
  static \u0275fac = function AppAlertComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AppAlertComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppAlertComponent, selectors: [["app-alert"]], inputs: { mensagem: [1, "mensagem"], tipo: [1, "tipo"] }, outputs: { fechar: "fechar" }, decls: 1, vars: 1, consts: [[1, "custom-alert", 3, "ngClass"], [1, "close-btn", 3, "click"]], template: function AppAlertComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, AppAlertComponent_Conditional_0_Template, 7, 3, "div", 0);
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.mensagem() ? 0 : -1);
    }
  }, dependencies: [CommonModule, NgClass, MatIconModule, MatIcon], styles: ["\n\n.custom-alert[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 16px;\n  border-radius: 8px;\n  margin-bottom: 16px;\n  color: #fff;\n  font-weight: 500;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);\n}\n.success[_ngcontent-%COMP%] {\n  background-color: #2e7d32;\n  border-left: 5px solid #4caf50;\n}\n.error[_ngcontent-%COMP%] {\n  background-color: #c62828;\n  border-left: 5px solid #f44336;\n}\n.warning[_ngcontent-%COMP%] {\n  background-color: #ef6c00;\n  border-left: 5px solid #ff9800;\n}\n.close-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: none;\n  color: #fff;\n  font-size: 18px;\n  cursor: pointer;\n  margin-left: auto;\n}\n/*# sourceMappingURL=app-alert.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AppAlertComponent, [{
    type: Component,
    args: [{ selector: "app-alert", standalone: true, imports: [CommonModule, MatIconModule], template: `
    @if (mensagem()) {
      <div class="custom-alert" [ngClass]="tipo()">
        <mat-icon>{{ icone }}</mat-icon>
        <span>{{ mensagem() }}</span>
        <button class="close-btn" (click)="fechar.emit()">\xD7</button>
      </div>
    }
  `, styles: ["/* angular:styles/component:scss;a607f70d83d6869e02a5396e3eb7da48d898ac6804bef52d82292ef7eef4ca91;D:/PROJETOS_PESSOAIS/AGROPRODES/agroprodes/src/app/components/alert/app-alert.component.ts */\n.custom-alert {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 16px;\n  border-radius: 8px;\n  margin-bottom: 16px;\n  color: #fff;\n  font-weight: 500;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);\n}\n.success {\n  background-color: #2e7d32;\n  border-left: 5px solid #4caf50;\n}\n.error {\n  background-color: #c62828;\n  border-left: 5px solid #f44336;\n}\n.warning {\n  background-color: #ef6c00;\n  border-left: 5px solid #ff9800;\n}\n.close-btn {\n  background: none;\n  border: none;\n  color: #fff;\n  font-size: 18px;\n  cursor: pointer;\n  margin-left: auto;\n}\n/*# sourceMappingURL=app-alert.component.css.map */\n"] }]
  }], null, { mensagem: [{ type: Input, args: [{ isSignal: true, alias: "mensagem", required: false }] }], tipo: [{ type: Input, args: [{ isSignal: true, alias: "tipo", required: false }] }], fechar: [{ type: Output, args: ["fechar"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppAlertComponent, { className: "AppAlertComponent", filePath: "src/app/components/alert/app-alert.component.ts", lineNumber: 36 });
})();

// src/app/shared/service/viacep.service.ts
var ViaCepService = class _ViaCepService {
  http = inject(HttpClient);
  consultarCep(cep) {
    const cepLimpo = cep.replace(/\D/g, "");
    if (cepLimpo.length !== 8) {
      return new Observable((observer) => observer.next(null));
    }
    return this.http.get(`https://viacep.com.br/ws/${cepLimpo}/json/`).pipe(map((res) => res && !res.erro ? res : null));
  }
  static \u0275fac = function ViaCepService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ViaCepService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ViaCepService, factory: _ViaCepService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ViaCepService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/pages/operacoes/components/manutencao-empresa/manutencao-empresa.ts
var _c03 = () => [5, 10, 25];
function ManutencaoEmpresaComponent_Conditional_2_th_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 16);
    \u0275\u0275text(1, " Raz\xE3o Social ");
    \u0275\u0275elementEnd();
  }
}
function ManutencaoEmpresaComponent_Conditional_2_td_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r3.razaoSocial, " ");
  }
}
function ManutencaoEmpresaComponent_Conditional_2_th_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 16);
    \u0275\u0275text(1, " CNPJ ");
    \u0275\u0275elementEnd();
  }
}
function ManutencaoEmpresaComponent_Conditional_2_td_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const element_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r4.cnpj, " ");
  }
}
function ManutencaoEmpresaComponent_Conditional_2_th_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 16);
    \u0275\u0275text(1, " Status ");
    \u0275\u0275elementEnd();
  }
}
function ManutencaoEmpresaComponent_Conditional_2_td_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "td", 17)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const element_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275styleProp("color", element_r5.ativo !== false ? "#4caf50" : "#f44336");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", element_r5.ativo !== false ? "Ativo" : "Inativo", " ");
  }
}
function ManutencaoEmpresaComponent_Conditional_2_th_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "th", 16);
    \u0275\u0275text(1, " A\xE7\xF5es ");
    \u0275\u0275elementEnd();
  }
}
function ManutencaoEmpresaComponent_Conditional_2_td_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "td", 17)(1, "button", 18);
    \u0275\u0275listener("click", function ManutencaoEmpresaComponent_Conditional_2_td_20_Template_button_click_1_listener() {
      const element_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.abrirEdicao(element_r7));
    });
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3, "manage_accounts");
    \u0275\u0275elementEnd()()();
  }
}
function ManutencaoEmpresaComponent_Conditional_2_tr_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 19);
  }
}
function ManutencaoEmpresaComponent_Conditional_2_tr_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "tr", 20);
  }
}
function ManutencaoEmpresaComponent_Conditional_2_Conditional_24_div_8_For_17_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 50);
    \u0275\u0275listener("click", function ManutencaoEmpresaComponent_Conditional_2_Conditional_24_div_8_For_17_Conditional_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r12);
      const \u0275$index_129_r13 = \u0275\u0275nextContext().$index;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.removerEndereco(\u0275$index_129_r13));
    });
    \u0275\u0275elementStart(1, "mat-icon", 51);
    \u0275\u0275text(2, "delete");
    \u0275\u0275elementEnd()();
  }
}
function ManutencaoEmpresaComponent_Conditional_2_Conditional_24_div_8_For_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 35)(1, "div", 36)(2, "span", 37);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, ManutencaoEmpresaComponent_Conditional_2_Conditional_24_div_8_For_17_Conditional_4_Template, 3, 0, "button", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 39)(6, "mat-form-field", 40)(7, "mat-label");
    \u0275\u0275text(8, "CEP");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "input", 41);
    \u0275\u0275twoWayListener("ngModelChange", function ManutencaoEmpresaComponent_Conditional_2_Conditional_24_div_8_For_17_Template_input_ngModelChange_9_listener($event) {
      const end_r14 = \u0275\u0275restoreView(_r11).$implicit;
      \u0275\u0275twoWayBindingSet(end_r14.cep, $event) || (end_r14.cep = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("blur", function ManutencaoEmpresaComponent_Conditional_2_Conditional_24_div_8_For_17_Template_input_blur_9_listener($event) {
      const \u0275$index_129_r13 = \u0275\u0275restoreView(_r11).$index;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.buscarCep(\u0275$index_129_r13, $event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "mat-form-field", 42)(11, "mat-label");
    \u0275\u0275text(12, "Logradouro");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "input", 43);
    \u0275\u0275twoWayListener("ngModelChange", function ManutencaoEmpresaComponent_Conditional_2_Conditional_24_div_8_For_17_Template_input_ngModelChange_13_listener($event) {
      const end_r14 = \u0275\u0275restoreView(_r11).$implicit;
      \u0275\u0275twoWayBindingSet(end_r14.logradouro, $event) || (end_r14.logradouro = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(14, "div", 44)(15, "mat-form-field", 45)(16, "mat-label");
    \u0275\u0275text(17, "N\xFAmero");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "input", 43);
    \u0275\u0275twoWayListener("ngModelChange", function ManutencaoEmpresaComponent_Conditional_2_Conditional_24_div_8_For_17_Template_input_ngModelChange_18_listener($event) {
      const end_r14 = \u0275\u0275restoreView(_r11).$implicit;
      \u0275\u0275twoWayBindingSet(end_r14.numero, $event) || (end_r14.numero = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "mat-form-field", 46)(20, "mat-label");
    \u0275\u0275text(21, "Complemento");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "input", 43);
    \u0275\u0275twoWayListener("ngModelChange", function ManutencaoEmpresaComponent_Conditional_2_Conditional_24_div_8_For_17_Template_input_ngModelChange_22_listener($event) {
      const end_r14 = \u0275\u0275restoreView(_r11).$implicit;
      \u0275\u0275twoWayBindingSet(end_r14.complemento, $event) || (end_r14.complemento = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(23, "div", 44)(24, "mat-form-field", 40)(25, "mat-label");
    \u0275\u0275text(26, "Bairro");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "input", 43);
    \u0275\u0275twoWayListener("ngModelChange", function ManutencaoEmpresaComponent_Conditional_2_Conditional_24_div_8_For_17_Template_input_ngModelChange_27_listener($event) {
      const end_r14 = \u0275\u0275restoreView(_r11).$implicit;
      \u0275\u0275twoWayBindingSet(end_r14.bairro, $event) || (end_r14.bairro = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(28, "mat-form-field", 47)(29, "mat-label");
    \u0275\u0275text(30, "Cidade");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "input", 43);
    \u0275\u0275twoWayListener("ngModelChange", function ManutencaoEmpresaComponent_Conditional_2_Conditional_24_div_8_For_17_Template_input_ngModelChange_31_listener($event) {
      const end_r14 = \u0275\u0275restoreView(_r11).$implicit;
      \u0275\u0275twoWayBindingSet(end_r14.cidade, $event) || (end_r14.cidade = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "mat-form-field", 48)(33, "mat-label");
    \u0275\u0275text(34, "UF");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(35, "input", 49);
    \u0275\u0275twoWayListener("ngModelChange", function ManutencaoEmpresaComponent_Conditional_2_Conditional_24_div_8_For_17_Template_input_ngModelChange_35_listener($event) {
      const end_r14 = \u0275\u0275restoreView(_r11).$implicit;
      \u0275\u0275twoWayBindingSet(end_r14.estado, $event) || (end_r14.estado = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const end_r14 = ctx.$implicit;
    const \u0275$index_129_r13 = ctx.$index;
    const e_r10 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Endere\xE7o #", \u0275$index_129_r13 + 1);
    \u0275\u0275advance();
    \u0275\u0275conditional(e_r10.enderecos.length > 1 ? 4 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", end_r14.cep);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", end_r14.logradouro);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", end_r14.numero);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", end_r14.complemento);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", end_r14.bairro);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", end_r14.cidade);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", end_r14.estado);
  }
}
function ManutencaoEmpresaComponent_Conditional_2_Conditional_24_div_8_For_26_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 57);
    \u0275\u0275listener("click", function ManutencaoEmpresaComponent_Conditional_2_Conditional_24_div_8_For_26_Conditional_4_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r16);
      const \u0275$index_209_r17 = \u0275\u0275nextContext().$index;
      const ctx_r1 = \u0275\u0275nextContext(4);
      return \u0275\u0275resetView(ctx_r1.removerTelefone(\u0275$index_209_r17));
    });
    \u0275\u0275elementStart(1, "mat-icon", 51);
    \u0275\u0275text(2, "delete");
    \u0275\u0275elementEnd()();
  }
}
function ManutencaoEmpresaComponent_Conditional_2_Conditional_24_div_8_For_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 35)(1, "div", 36)(2, "span", 37);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(4, ManutencaoEmpresaComponent_Conditional_2_Conditional_24_div_8_For_26_Conditional_4_Template, 3, 0, "button", 52);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 39)(6, "mat-form-field", 53)(7, "mat-label");
    \u0275\u0275text(8, "DDD");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "input", 54);
    \u0275\u0275twoWayListener("ngModelChange", function ManutencaoEmpresaComponent_Conditional_2_Conditional_24_div_8_For_26_Template_input_ngModelChange_9_listener($event) {
      const tel_r18 = \u0275\u0275restoreView(_r15).$implicit;
      \u0275\u0275twoWayBindingSet(tel_r18.ddd, $event) || (tel_r18.ddd = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "mat-form-field", 55)(11, "mat-label");
    \u0275\u0275text(12, "N\xFAmero");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "input", 56);
    \u0275\u0275twoWayListener("ngModelChange", function ManutencaoEmpresaComponent_Conditional_2_Conditional_24_div_8_For_26_Template_input_ngModelChange_13_listener($event) {
      const tel_r18 = \u0275\u0275restoreView(_r15).$implicit;
      \u0275\u0275twoWayBindingSet(tel_r18.numero, $event) || (tel_r18.numero = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const tel_r18 = ctx.$implicit;
    const \u0275$index_209_r17 = ctx.$index;
    const e_r10 = \u0275\u0275nextContext().ngIf;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Telefone #", \u0275$index_209_r17 + 1);
    \u0275\u0275advance();
    \u0275\u0275conditional(e_r10.telefones.length > 1 ? 4 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275twoWayProperty("ngModel", tel_r18.ddd);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", tel_r18.numero);
  }
}
function ManutencaoEmpresaComponent_Conditional_2_Conditional_24_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 28)(1, "mat-form-field", 29)(2, "mat-label");
    \u0275\u0275text(3, "Raz\xE3o Social");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 30);
    \u0275\u0275twoWayListener("ngModelChange", function ManutencaoEmpresaComponent_Conditional_2_Conditional_24_div_8_Template_input_ngModelChange_4_listener($event) {
      const e_r10 = \u0275\u0275restoreView(_r9).ngIf;
      \u0275\u0275twoWayBindingSet(e_r10.razaoSocial, $event) || (e_r10.razaoSocial = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "mat-form-field", 29)(6, "mat-label");
    \u0275\u0275text(7, "CNPJ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "input", 31);
    \u0275\u0275listener("input", function ManutencaoEmpresaComponent_Conditional_2_Conditional_24_div_8_Template_input_input_8_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.aplicarMascaraCnpj($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 32)(10, "h4", 33);
    \u0275\u0275text(11, "Endere\xE7os");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 34);
    \u0275\u0275listener("click", function ManutencaoEmpresaComponent_Conditional_2_Conditional_24_div_8_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.adicionarEndereco());
    });
    \u0275\u0275elementStart(13, "mat-icon");
    \u0275\u0275text(14, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(15, " Adicionar Endere\xE7o ");
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(16, ManutencaoEmpresaComponent_Conditional_2_Conditional_24_div_8_For_17_Template, 36, 9, "div", 35, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementStart(18, "div", 32)(19, "h4", 33);
    \u0275\u0275text(20, "Telefones");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "button", 34);
    \u0275\u0275listener("click", function ManutencaoEmpresaComponent_Conditional_2_Conditional_24_div_8_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.adicionarTelefone());
    });
    \u0275\u0275elementStart(22, "mat-icon");
    \u0275\u0275text(23, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275text(24, " Adicionar Telefone ");
    \u0275\u0275elementEnd()();
    \u0275\u0275repeaterCreate(25, ManutencaoEmpresaComponent_Conditional_2_Conditional_24_div_8_For_26_Template, 14, 4, "div", 35, \u0275\u0275repeaterTrackByIndex);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const e_r10 = ctx.ngIf;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", e_r10.razaoSocial);
    \u0275\u0275property("readonly", ctx_r1.modoEdicao());
    \u0275\u0275advance(4);
    \u0275\u0275property("value", e_r10.cnpj)("readonly", ctx_r1.modoEdicao());
    \u0275\u0275advance(8);
    \u0275\u0275repeater(e_r10.enderecos);
    \u0275\u0275advance(9);
    \u0275\u0275repeater(e_r10.telefones);
  }
}
function ManutencaoEmpresaComponent_Conditional_2_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275listener("click", function ManutencaoEmpresaComponent_Conditional_2_Conditional_24_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.fecharActionbar());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(1, "div", 22)(2, "div", 23)(3, "h3");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 24);
    \u0275\u0275listener("click", function ManutencaoEmpresaComponent_Conditional_2_Conditional_24_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.fecharActionbar());
    });
    \u0275\u0275elementStart(6, "mat-icon");
    \u0275\u0275text(7, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(8, ManutencaoEmpresaComponent_Conditional_2_Conditional_24_div_8_Template, 27, 4, "div", 25);
    \u0275\u0275elementStart(9, "div", 26)(10, "button", 27);
    \u0275\u0275listener("click", function ManutencaoEmpresaComponent_Conditional_2_Conditional_24_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.fecharActionbar());
    });
    \u0275\u0275text(11, "Cancelar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 4);
    \u0275\u0275listener("click", function ManutencaoEmpresaComponent_Conditional_2_Conditional_24_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.salvar());
    });
    \u0275\u0275text(13, "Salvar");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.modoEdicao() ? "Editar Empresa" : "Cadastrar Nova Empresa");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r1.empresaSelecionada());
  }
}
function ManutencaoEmpresaComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 3)(1, "h2");
    \u0275\u0275text(2, "Painel Administrativo: Gest\xE3o de Empresas");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 4);
    \u0275\u0275listener("click", function ManutencaoEmpresaComponent_Conditional_2_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.abrirNovoCadastro());
    });
    \u0275\u0275elementStart(4, "mat-icon");
    \u0275\u0275text(5, "business");
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, " Nova Empresa ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "div", 5)(8, "table", 6);
    \u0275\u0275elementContainerStart(9, 7);
    \u0275\u0275template(10, ManutencaoEmpresaComponent_Conditional_2_th_10_Template, 2, 0, "th", 8)(11, ManutencaoEmpresaComponent_Conditional_2_td_11_Template, 2, 1, "td", 9);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(12, 10);
    \u0275\u0275template(13, ManutencaoEmpresaComponent_Conditional_2_th_13_Template, 2, 0, "th", 8)(14, ManutencaoEmpresaComponent_Conditional_2_td_14_Template, 2, 1, "td", 9);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(15, 11);
    \u0275\u0275template(16, ManutencaoEmpresaComponent_Conditional_2_th_16_Template, 2, 0, "th", 8)(17, ManutencaoEmpresaComponent_Conditional_2_td_17_Template, 3, 3, "td", 9);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275elementContainerStart(18, 12);
    \u0275\u0275template(19, ManutencaoEmpresaComponent_Conditional_2_th_19_Template, 2, 0, "th", 8)(20, ManutencaoEmpresaComponent_Conditional_2_td_20_Template, 4, 0, "td", 9);
    \u0275\u0275elementContainerEnd();
    \u0275\u0275template(21, ManutencaoEmpresaComponent_Conditional_2_tr_21_Template, 1, 0, "tr", 13)(22, ManutencaoEmpresaComponent_Conditional_2_tr_22_Template, 1, 0, "tr", 14);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "mat-paginator", 15);
    \u0275\u0275listener("page", function ManutencaoEmpresaComponent_Conditional_2_Template_mat_paginator_page_23_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.mudarPagina($event));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(24, ManutencaoEmpresaComponent_Conditional_2_Conditional_24_Template, 14, 2);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275property("dataSource", ctx_r1.dataSource());
    \u0275\u0275advance(13);
    \u0275\u0275property("matHeaderRowDef", ctx_r1.displayedColumns);
    \u0275\u0275advance();
    \u0275\u0275property("matRowDefColumns", ctx_r1.displayedColumns);
    \u0275\u0275advance();
    \u0275\u0275property("length", ctx_r1.totalElements())("pageSize", ctx_r1.pageSize())("pageSizeOptions", \u0275\u0275pureFunction0(7, _c03));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.drawerAberto() ? 24 : -1);
  }
}
function ManutencaoEmpresaComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2)(1, "h3");
    \u0275\u0275text(2, "Acesso Restrito");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Voc\xEA n\xE3o possui permiss\xE3o de Administrador para visualizar a gest\xE3o de empresas.");
    \u0275\u0275elementEnd()();
  }
}
var ManutencaoEmpresaComponent = class _ManutencaoEmpresaComponent {
  manutencaoService = inject(ManutencaoService);
  pessoaService = inject(PessoaService);
  viaCepService = inject(ViaCepService);
  isAdmin = signal(false, ...ngDevMode ? [{ debugName: "isAdmin" }] : []);
  alertaMsg = signal("", ...ngDevMode ? [{ debugName: "alertaMsg" }] : []);
  alertaTipo = signal("success", ...ngDevMode ? [{ debugName: "alertaTipo" }] : []);
  displayedColumns = ["razaoSocial", "cnpj", "status", "acoes"];
  dataSource = signal([], ...ngDevMode ? [{ debugName: "dataSource" }] : []);
  totalElements = signal(0, ...ngDevMode ? [{ debugName: "totalElements" }] : []);
  pageSize = signal(10, ...ngDevMode ? [{ debugName: "pageSize" }] : []);
  pageIndex = signal(0, ...ngDevMode ? [{ debugName: "pageIndex" }] : []);
  drawerAberto = signal(false, ...ngDevMode ? [{ debugName: "drawerAberto" }] : []);
  modoEdicao = signal(false, ...ngDevMode ? [{ debugName: "modoEdicao" }] : []);
  // 🟢 Estrutura adaptada para suportar múltiplos endereços e telefones
  empresaSelecionada = signal({
    razaoSocial: "",
    cnpj: "",
    ativo: true,
    enderecos: [],
    telefones: []
  }, ...ngDevMode ? [{ debugName: "empresaSelecionada" }] : []);
  ngOnInit() {
    this.verificarPermissaoAdmin();
  }
  verificarPermissaoAdmin() {
    const produtor = this.pessoaService.produtorAtual();
    const admin = !!(produtor?.tipo === "ADMIN" || produtor?.perfil?.nome?.toUpperCase().includes("ADMIN"));
    this.isAdmin.set(admin);
    if (admin)
      this.carregarEmpresas();
  }
  carregarEmpresas(page = 0, size = 10) {
    this.manutencaoService.listarEmpresasPaginated(page, size).subscribe({
      next: (res) => {
        this.dataSource.set(res.content);
        this.totalElements.set(res.totalElements);
      },
      error: () => this.mostrarAlerta("Erro ao carregar empresas.", "error")
    });
  }
  mudarPagina(event) {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
    this.carregarEmpresas(event.pageIndex, event.pageSize);
  }
  abrirNovoCadastro() {
    this.modoEdicao.set(false);
    this.empresaSelecionada.set({
      razaoSocial: "",
      cnpj: "",
      ativo: true,
      enderecos: [{ cep: "", logradouro: "", numero: "", complemento: "", bairro: "", cidade: "", estado: "" }],
      telefones: [{ ddd: "", numero: "", tipo: "COMERCIAL" }]
    });
    this.drawerAberto.set(true);
  }
  abrirEdicao(empresa) {
    this.modoEdicao.set(true);
    this.empresaSelecionada.set(__spreadProps(__spreadValues({}, empresa), {
      enderecos: empresa.enderecos?.length ? [...empresa.enderecos] : [{ cep: "", logradouro: "", numero: "" }],
      telefones: empresa.telefones?.length ? [...empresa.telefones] : [{ ddd: "", numero: "", tipo: "COMERCIAL" }]
    }));
    this.drawerAberto.set(true);
  }
  fecharActionbar() {
    this.drawerAberto.set(false);
  }
  // Métodos para adicionar ou remover linhas dinâmicas
  adicionarEndereco() {
    this.empresaSelecionada.update((e) => __spreadProps(__spreadValues({}, e), {
      enderecos: [...e.enderecos || [], { cep: "", logradouro: "", numero: "", complemento: "", bairro: "", cidade: "", estado: "" }]
    }));
  }
  removerEndereco(index) {
    this.empresaSelecionada.update((e) => __spreadProps(__spreadValues({}, e), {
      enderecos: e.enderecos?.filter((_, i) => i !== index)
    }));
  }
  adicionarTelefone() {
    this.empresaSelecionada.update((e) => __spreadProps(__spreadValues({}, e), {
      telefones: [...e.telefones || [], { ddd: "", numero: "", tipo: "COMERCIAL" }]
    }));
  }
  removerTelefone(index) {
    this.empresaSelecionada.update((e) => __spreadProps(__spreadValues({}, e), {
      telefones: e.telefones?.filter((_, i) => i !== index)
    }));
  }
  aplicarMascaraCnpj(event) {
    const formatado = MascaraUtils.aplicarCnpj(event.target.value);
    this.empresaSelecionada.update((e) => __spreadProps(__spreadValues({}, e), { cnpj: formatado }));
  }
  buscarCep(index, event) {
    const cepLimpo = event.target.value.replace(/\D/g, "");
    if (cepLimpo.length === 8) {
      this.viaCepService.consultarCep(cepLimpo).subscribe({
        next: (dados) => {
          if (dados) {
            this.empresaSelecionada.update((e) => {
              const ends = [...e.enderecos || []];
              ends[index] = __spreadProps(__spreadValues({}, ends[index]), {
                cep: dados.cep,
                logradouro: dados.logradouro,
                bairro: dados.bairro,
                cidade: dados.localidade,
                estado: dados.uf
              });
              return __spreadProps(__spreadValues({}, e), { enderecos: ends });
            });
          }
        }
      });
    }
  }
  salvar() {
    const dados = this.empresaSelecionada();
    if (this.modoEdicao() && dados.id) {
      this.manutencaoService.atualizarEmpresa(dados.id, dados).subscribe({
        next: () => {
          this.mostrarAlerta("Endere\xE7os e telefones atualizados com sucesso!", "success");
          this.fecharActionbar();
          this.carregarEmpresas(this.pageIndex(), this.pageSize());
        },
        error: (err) => this.mostrarAlerta(err.error?.message || "Erro ao atualizar empresa.", "error")
      });
    } else {
      this.manutencaoService.cadastrarEmpresa(dados).subscribe({
        next: () => {
          this.mostrarAlerta("Empresa cadastrada com sucesso!", "success");
          this.fecharActionbar();
          this.carregarEmpresas(this.pageIndex(), this.pageSize());
        },
        error: (err) => this.mostrarAlerta(err.error?.message || "Erro ao salvar empresa.", "error")
      });
    }
  }
  mostrarAlerta(msg, tipo) {
    this.alertaMsg.set(msg);
    this.alertaTipo.set(tipo);
  }
  static \u0275fac = function ManutencaoEmpresaComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ManutencaoEmpresaComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ManutencaoEmpresaComponent, selectors: [["app-manutencao-empresa"]], decls: 4, vars: 3, consts: [[1, "empresas-container", 2, "padding", "24px", "color", "white"], [3, "fechar", "mensagem", "tipo"], [2, "text-align", "center", "padding", "40px", "color", "#ff9800"], [1, "header-action-row", 2, "display", "flex", "justify-content", "space-between", "align-items", "center", "margin-bottom", "20px"], ["mat-flat-button", "", "color", "primary", 3, "click"], [1, "table-card"], ["mat-table", "", 1, "mat-elevation-z8", 2, "width", "100%", 3, "dataSource"], ["matColumnDef", "razaoSocial"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "cnpj"], ["matColumnDef", "status"], ["matColumnDef", "acoes"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], [3, "page", "length", "pageSize", "pageSizeOptions"], ["mat-header-cell", ""], ["mat-cell", ""], ["mat-icon-button", "", "color", "primary", "matTooltip", "Editar Empresa", 3, "click"], ["mat-header-row", ""], ["mat-row", ""], [1, "drawer-backdrop", 2, "position", "fixed", "top", "0", "left", "0", "width", "100vw", "height", "100vh", "background", "rgba(0,0,0,0.5)", "z-index", "1000", 3, "click"], [1, "action-bar", "drawer-open", 2, "position", "fixed", "top", "0", "right", "0", "width", "500px", "height", "100vh", "background", "#122017", "padding", "24px", "z-index", "1001", "overflow-y", "auto", "box-shadow", "-4px 0 15px rgba(0,0,0,0.5)"], [1, "drawer-header", 2, "display", "flex", "justify-content", "space-between", "align-items", "center", "margin-bottom", "20px"], ["mat-icon-button", "", 3, "click"], ["class", "drawer-body", 4, "ngIf"], [1, "drawer-footer", 2, "display", "flex", "justify-content", "flex-end", "gap", "12px", "margin-top", "24px"], ["mat-stroked-button", "", 3, "click"], [1, "drawer-body"], ["appearance", "outline", 2, "width", "100%", "margin-bottom", "12px"], ["matInput", "", "placeholder", "Nome da Empresa", 3, "ngModelChange", "ngModel", "readonly"], ["matInput", "", "placeholder", "00.000.000/0000-00", "maxlength", "18", 3, "input", "value", "readonly"], [2, "display", "flex", "justify-content", "space-between", "align-items", "center", "margin", "16px 0 8px"], [2, "color", "#76ff03", "margin", "0"], ["mat-stroked-button", "", "color", "accent", 2, "font-size", "12px", "color", "#76ff03", "border-color", "#76ff03", 3, "click"], [2, "background", "rgba(255,255,255,0.03)", "padding", "12px", "border-radius", "8px", "margin-bottom", "12px", "border", "1px solid rgba(255,255,255,0.1)"], [2, "display", "flex", "justify-content", "space-between", "align-items", "center", "margin-bottom", "8px"], [2, "font-size", "12px", "color", "rgba(255,255,255,0.7)"], ["mat-icon-button", "", "color", "warn", "matTooltip", "Remover endere\xE7o"], [2, "display", "flex", "gap", "8px"], ["appearance", "outline", 2, "width", "40%"], ["matInput", "", "placeholder", "00000-000", "maxlength", "9", 3, "ngModelChange", "blur", "ngModel"], ["appearance", "outline", 2, "width", "60%"], ["matInput", "", 3, "ngModelChange", "ngModel"], [2, "display", "flex", "gap", "8px", "margin-top", "8px"], ["appearance", "outline", 2, "width", "35%"], ["appearance", "outline", 2, "width", "65%"], ["appearance", "outline", 2, "width", "45%"], ["appearance", "outline", 2, "width", "15%"], ["matInput", "", "maxlength", "2", 3, "ngModelChange", "ngModel"], ["mat-icon-button", "", "color", "warn", "matTooltip", "Remover endere\xE7o", 3, "click"], [2, "font-size", "18px", "color", "#f44336"], ["mat-icon-button", "", "color", "warn", "matTooltip", "Remover telefone"], ["appearance", "outline", 2, "width", "30%"], ["matInput", "", "maxlength", "3", "placeholder", "00", 3, "ngModelChange", "ngModel"], ["appearance", "outline", 2, "width", "70%"], ["matInput", "", "placeholder", "00000-0000", 3, "ngModelChange", "ngModel"], ["mat-icon-button", "", "color", "warn", "matTooltip", "Remover telefone", 3, "click"]], template: function ManutencaoEmpresaComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "app-alert", 1);
      \u0275\u0275listener("fechar", function ManutencaoEmpresaComponent_Template_app_alert_fechar_1_listener() {
        return ctx.alertaMsg.set("");
      });
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(2, ManutencaoEmpresaComponent_Conditional_2_Template, 25, 8)(3, ManutencaoEmpresaComponent_Conditional_3_Template, 5, 0, "div", 2);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275property("mensagem", ctx.alertaMsg())("tipo", ctx.alertaTipo());
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.isAdmin() ? 2 : 3);
    }
  }, dependencies: [CommonModule, NgIf, FormsModule, DefaultValueAccessor, NgControlStatus, MaxLengthValidator, NgModel, MatTableModule, MatTable, MatHeaderCellDef, MatHeaderRowDef, MatColumnDef, MatCellDef, MatRowDef, MatHeaderCell, MatCell, MatHeaderRow, MatRow, MatPaginatorModule, MatPaginator, MatButtonModule, MatButton, MatIconButton, MatIconModule, MatIcon, MatTooltipModule, MatTooltip, MatFormFieldModule, MatFormField, MatLabel, MatInputModule, MatInput, AppAlertComponent], styles: ['@charset "UTF-8";\n\n\n\n.action-bar[_ngcontent-%COMP%]     {\n}\n.action-bar[_ngcontent-%COMP%]     .mat-mdc-text-field-wrapper {\n  background-color: rgba(255, 255, 255, 0.08) !important;\n  border-radius: 8px !important;\n}\n.action-bar[_ngcontent-%COMP%]     .mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-notched-outline__leading, \n.action-bar[_ngcontent-%COMP%]     .mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-notched-outline__notch, \n.action-bar[_ngcontent-%COMP%]     .mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-notched-outline__trailing {\n  border-color: rgba(255, 255, 255, 0.25) !important;\n}\n.action-bar[_ngcontent-%COMP%]     .mdc-text-field--outlined:not(.mdc-text-field--disabled):hover .mdc-notched-outline__leading, \n.action-bar[_ngcontent-%COMP%]     .mdc-text-field--outlined:not(.mdc-text-field--disabled):hover .mdc-notched-outline__notch, \n.action-bar[_ngcontent-%COMP%]     .mdc-text-field--outlined:not(.mdc-text-field--disabled):hover .mdc-notched-outline__trailing {\n  border-color: #76ff03 !important;\n}\n.action-bar[_ngcontent-%COMP%]     input.mat-input-element, \n.action-bar[_ngcontent-%COMP%]     .mat-mdc-input-element {\n  color: #ffffff !important;\n  font-weight: 500;\n}\n.action-bar[_ngcontent-%COMP%]     input.mat-input-element::placeholder, \n.action-bar[_ngcontent-%COMP%]     .mat-mdc-input-element::placeholder {\n  color: rgba(255, 255, 255, 0.5) !important;\n}\n.action-bar[_ngcontent-%COMP%]     .mat-mdc-floating-label {\n  color: rgba(255, 255, 255, 0.7) !important;\n}\n/*# sourceMappingURL=manutencao-empresa.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ManutencaoEmpresaComponent, [{
    type: Component,
    args: [{ selector: "app-manutencao-empresa", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatTableModule,
      MatPaginatorModule,
      MatButtonModule,
      MatIconModule,
      MatTooltipModule,
      MatFormFieldModule,
      MatInputModule,
      AppAlertComponent
    ], template: `<div class="empresas-container" style="padding: 24px; color: white;">\r
  <app-alert [mensagem]="alertaMsg()" [tipo]="alertaTipo()" (fechar)="alertaMsg.set('')"></app-alert>\r
\r
  @if (isAdmin()) {\r
    <div class="header-action-row" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">\r
      <h2>Painel Administrativo: Gest\xE3o de Empresas</h2>\r
      <button mat-flat-button color="primary" (click)="abrirNovoCadastro()">\r
        <mat-icon>business</mat-icon> Nova Empresa\r
      </button>\r
    </div>\r
\r
    <div class="table-card">\r
      <table mat-table [dataSource]="dataSource()" class="mat-elevation-z8" style="width: 100%;">\r
        <ng-container matColumnDef="razaoSocial">\r
          <th mat-header-cell *matHeaderCellDef> Raz\xE3o Social </th>\r
          <td mat-cell *matCellDef="let element"> {{element.razaoSocial}} </td>\r
        </ng-container>\r
\r
        <ng-container matColumnDef="cnpj">\r
          <th mat-header-cell *matHeaderCellDef> CNPJ </th>\r
          <td mat-cell *matCellDef="let element"> {{element.cnpj}} </td>\r
        </ng-container>\r
\r
        <ng-container matColumnDef="status">\r
          <th mat-header-cell *matHeaderCellDef> Status </th>\r
          <td mat-cell *matCellDef="let element">\r
            <span [style.color]="element.ativo !== false ? '#4caf50' : '#f44336'">\r
              {{ element.ativo !== false ? 'Ativo' : 'Inativo' }}\r
            </span>\r
          </td>\r
        </ng-container>\r
\r
        <ng-container matColumnDef="acoes">\r
          <th mat-header-cell *matHeaderCellDef> A\xE7\xF5es </th>\r
          <td mat-cell *matCellDef="let element">\r
            <button mat-icon-button color="primary" (click)="abrirEdicao(element)" matTooltip="Editar Empresa">\r
              <mat-icon>manage_accounts</mat-icon>\r
            </button>\r
          </td>\r
        </ng-container>\r
\r
        <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>\r
        <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>\r
      </table>\r
\r
      <mat-paginator [length]="totalElements()" [pageSize]="pageSize()" [pageSizeOptions]="[5, 10, 25]" (page)="mudarPagina($event)"></mat-paginator>\r
    </div>\r
\r
    <!-- ACTION BAR LATERAL -->\r
    @if (drawerAberto()) {\r
      <div class="drawer-backdrop" (click)="fecharActionbar()" style="position:fixed;top:0;left:0;width:100vw;height:100vh;background:rgba(0,0,0,0.5);z-index:1000;"></div>\r
      <div class="action-bar drawer-open" style="position:fixed;top:0;right:0;width:500px;height:100vh;background:#122017;padding:24px;z-index:1001;overflow-y:auto;box-shadow:-4px 0 15px rgba(0,0,0,0.5);">\r
\r
        <div class="drawer-header" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;">\r
          <h3>{{ modoEdicao() ? 'Editar Empresa' : 'Cadastrar Nova Empresa' }}</h3>\r
          <button mat-icon-button (click)="fecharActionbar()"><mat-icon>close</mat-icon></button>\r
        </div>\r
\r
        <div class="drawer-body" *ngIf="empresaSelecionada() as e">\r
          <mat-form-field appearance="outline" style="width:100%; margin-bottom:12px;">\r
            <mat-label>Raz\xE3o Social</mat-label>\r
            <input matInput [(ngModel)]="e.razaoSocial" [readonly]="modoEdicao()" placeholder="Nome da Empresa">\r
          </mat-form-field>\r
\r
          <mat-form-field appearance="outline" style="width:100%; margin-bottom:12px;">\r
            <mat-label>CNPJ</mat-label>\r
            <input matInput [value]="e.cnpj" (input)="aplicarMascaraCnpj($event)" [readonly]="modoEdicao()" placeholder="00.000.000/0000-00" maxlength="18">\r
          </mat-form-field>\r
\r
          <!-- SE\xC7\xC3O DE ENDERE\xC7OS M\xDALTIPLOS -->\r
          <div style="display: flex; justify-content: space-between; align-items: center; margin: 16px 0 8px;">\r
            <h4 style="color: #76ff03; margin: 0;">Endere\xE7os</h4>\r
            <button mat-stroked-button color="accent" (click)="adicionarEndereco()" style="font-size: 12px; color: #76ff03; border-color: #76ff03;">\r
              <mat-icon>add</mat-icon> Adicionar Endere\xE7o\r
            </button>\r
          </div>\r
\r
          @for (end of e.enderecos; track $index; let i = $index) {\r
            <div style="background: rgba(255,255,255,0.03); padding: 12px; border-radius: 8px; margin-bottom: 12px; border: 1px solid rgba(255,255,255,0.1);">\r
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">\r
                <span style="font-size: 12px; color: rgba(255,255,255,0.7);">Endere\xE7o #{{ i + 1 }}</span>\r
                @if (e.enderecos.length > 1) {\r
                  <button mat-icon-button color="warn" (click)="removerEndereco(i)" matTooltip="Remover endere\xE7o">\r
                    <mat-icon style="font-size: 18px; color: #f44336;">delete</mat-icon>\r
                  </button>\r
                }\r
              </div>\r
\r
              <div style="display: flex; gap: 8px;">\r
                <mat-form-field appearance="outline" style="width: 40%;">\r
                  <mat-label>CEP</mat-label>\r
                  <input matInput [(ngModel)]="end.cep" (blur)="buscarCep(i, $event)" placeholder="00000-000" maxlength="9">\r
                </mat-form-field>\r
                <mat-form-field appearance="outline" style="width: 60%;">\r
                  <mat-label>Logradouro</mat-label>\r
                  <input matInput [(ngModel)]="end.logradouro">\r
                </mat-form-field>\r
              </div>\r
\r
              <div style="display: flex; gap: 8px; margin-top: 8px;">\r
                <mat-form-field appearance="outline" style="width: 35%;">\r
                  <mat-label>N\xFAmero</mat-label>\r
                  <input matInput [(ngModel)]="end.numero">\r
                </mat-form-field>\r
                <mat-form-field appearance="outline" style="width: 65%;">\r
                  <mat-label>Complemento</mat-label>\r
                  <input matInput [(ngModel)]="end.complemento">\r
                </mat-form-field>\r
              </div>\r
\r
              <div style="display: flex; gap: 8px; margin-top: 8px;">\r
                <mat-form-field appearance="outline" style="width: 40%;">\r
                  <mat-label>Bairro</mat-label>\r
                  <input matInput [(ngModel)]="end.bairro">\r
                </mat-form-field>\r
                <mat-form-field appearance="outline" style="width: 45%;">\r
                  <mat-label>Cidade</mat-label>\r
                  <input matInput [(ngModel)]="end.cidade">\r
                </mat-form-field>\r
                <mat-form-field appearance="outline" style="width: 15%;">\r
                  <mat-label>UF</mat-label>\r
                  <input matInput [(ngModel)]="end.estado" maxlength="2">\r
                </mat-form-field>\r
              </div>\r
            </div>\r
          }\r
\r
          <!-- SE\xC7\xC3O DE TELEFONES M\xDALTIPLOS -->\r
          <div style="display: flex; justify-content: space-between; align-items: center; margin: 16px 0 8px;">\r
            <h4 style="color: #76ff03; margin: 0;">Telefones</h4>\r
            <button mat-stroked-button color="accent" (click)="adicionarTelefone()" style="font-size: 12px; color: #76ff03; border-color: #76ff03;">\r
              <mat-icon>add</mat-icon> Adicionar Telefone\r
            </button>\r
          </div>\r
\r
          @for (tel of e.telefones; track $index; let i = $index) {\r
            <div style="background: rgba(255,255,255,0.03); padding: 12px; border-radius: 8px; margin-bottom: 12px; border: 1px solid rgba(255,255,255,0.1);">\r
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">\r
                <span style="font-size: 12px; color: rgba(255,255,255,0.7);">Telefone #{{ i + 1 }}</span>\r
                @if (e.telefones.length > 1) {\r
                  <button mat-icon-button color="warn" (click)="removerTelefone(i)" matTooltip="Remover telefone">\r
                    <mat-icon style="font-size: 18px; color: #f44336;">delete</mat-icon>\r
                  </button>\r
                }\r
              </div>\r
\r
              <div style="display: flex; gap: 8px;">\r
                <mat-form-field appearance="outline" style="width: 30%;">\r
                  <mat-label>DDD</mat-label>\r
                  <input matInput [(ngModel)]="tel.ddd" maxlength="3" placeholder="00">\r
                </mat-form-field>\r
                <mat-form-field appearance="outline" style="width: 70%;">\r
                  <mat-label>N\xFAmero</mat-label>\r
                  <input matInput [(ngModel)]="tel.numero" placeholder="00000-0000">\r
                </mat-form-field>\r
              </div>\r
            </div>\r
          }\r
        </div>\r
\r
        <div class="drawer-footer" style="display:flex; justify-content:flex-end; gap:12px; margin-top:24px;">\r
          <button mat-stroked-button (click)="fecharActionbar()">Cancelar</button>\r
          <button mat-flat-button color="primary" (click)="salvar()">Salvar</button>\r
        </div>\r
\r
      </div>\r
    }\r
  } @else {\r
    <div style="text-align: center; padding: 40px; color: #ff9800;">\r
      <h3>Acesso Restrito</h3>\r
      <p>Voc\xEA n\xE3o possui permiss\xE3o de Administrador para visualizar a gest\xE3o de empresas.</p>\r
    </div>\r
  }\r
</div>\r
`, styles: ['@charset "UTF-8";\n\n/* src/app/pages/operacoes/components/manutencao-empresa/manutencao-empresa.scss */\n.action-bar ::ng-deep {\n}\n.action-bar ::ng-deep .mat-mdc-text-field-wrapper {\n  background-color: rgba(255, 255, 255, 0.08) !important;\n  border-radius: 8px !important;\n}\n.action-bar ::ng-deep .mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-notched-outline__leading,\n.action-bar ::ng-deep .mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-notched-outline__notch,\n.action-bar ::ng-deep .mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-notched-outline__trailing {\n  border-color: rgba(255, 255, 255, 0.25) !important;\n}\n.action-bar ::ng-deep .mdc-text-field--outlined:not(.mdc-text-field--disabled):hover .mdc-notched-outline__leading,\n.action-bar ::ng-deep .mdc-text-field--outlined:not(.mdc-text-field--disabled):hover .mdc-notched-outline__notch,\n.action-bar ::ng-deep .mdc-text-field--outlined:not(.mdc-text-field--disabled):hover .mdc-notched-outline__trailing {\n  border-color: #76ff03 !important;\n}\n.action-bar ::ng-deep input.mat-input-element,\n.action-bar ::ng-deep .mat-mdc-input-element {\n  color: #ffffff !important;\n  font-weight: 500;\n}\n.action-bar ::ng-deep input.mat-input-element::placeholder,\n.action-bar ::ng-deep .mat-mdc-input-element::placeholder {\n  color: rgba(255, 255, 255, 0.5) !important;\n}\n.action-bar ::ng-deep .mat-mdc-floating-label {\n  color: rgba(255, 255, 255, 0.7) !important;\n}\n/*# sourceMappingURL=manutencao-empresa.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ManutencaoEmpresaComponent, { className: "ManutencaoEmpresaComponent", filePath: "src/app/pages/operacoes/components/manutencao-empresa/manutencao-empresa.ts", lineNumber: 29 });
})();

// src/app/pages/operacoes/perfis.service.ts
var PerfisService = class _PerfisService {
  http = inject(HttpClient);
  baseUrl = `${environment.url}/perfis-modulos`;
  listarPerfisComModulos() {
    return this.http.get(`${this.baseUrl}/perfis`);
  }
  listarTodosModulos() {
    return this.http.get(`${this.baseUrl}/modulos`);
  }
  associarModuloPerfil(perfilId, moduloIds) {
    return this.http.post(`${this.baseUrl}/associar`, { perfilId, moduloIds });
  }
  static \u0275fac = function PerfisService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PerfisService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _PerfisService, factory: _PerfisService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PerfisService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/pages/operacoes/components/manutencao-perfil.component/perfis-modulos.componen.ts
var _forTrack02 = ($index, $item) => $item.id;
function PerfisModulosComponent_For_10_Conditional_9_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-chip")(1, "mat-icon", 7);
    \u0275\u0275text(2, "extension");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const modulo_r1 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate2(" ", modulo_r1.nome, " (", modulo_r1.chaveRota, ") ");
  }
}
function PerfisModulosComponent_For_10_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-chip-set");
    \u0275\u0275repeaterCreate(1, PerfisModulosComponent_For_10_Conditional_9_For_2_Template, 4, 2, "mat-chip", null, _forTrack02);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const perfil_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(perfil_r2.modulos);
  }
}
function PerfisModulosComponent_For_10_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 6);
    \u0275\u0275text(1, "Nenhum m\xF3dulo associado a este perfil.");
    \u0275\u0275elementEnd();
  }
}
function PerfisModulosComponent_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-expansion-panel", 4)(1, "mat-expansion-panel-header")(2, "mat-panel-title")(3, "strong");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "mat-panel-description");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "div", 5);
    \u0275\u0275conditionalCreate(9, PerfisModulosComponent_For_10_Conditional_9_Template, 3, 0, "mat-chip-set")(10, PerfisModulosComponent_For_10_Conditional_10_Template, 2, 0, "p", 6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const perfil_r2 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(perfil_r2.nome);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" \xA0 (", perfil_r2.codigo, ") ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", (perfil_r2.modulos == null ? null : perfil_r2.modulos.length) || 0, " m\xF3dulo(s) associado(s) ");
    \u0275\u0275advance(2);
    \u0275\u0275conditional(perfil_r2.modulos && perfil_r2.modulos.length > 0 ? 9 : 10);
  }
}
function PerfisModulosComponent_Conditional_11_For_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-option", 17);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const perfil_r5 = ctx.$implicit;
    \u0275\u0275property("value", perfil_r5.id);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", perfil_r5.nome, " (", perfil_r5.codigo, ")");
  }
}
function PerfisModulosComponent_Conditional_11_For_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-checkbox", 23);
    \u0275\u0275listener("change", function PerfisModulosComponent_Conditional_11_For_19_Template_mat_checkbox_change_0_listener($event) {
      const modulo_r7 = \u0275\u0275restoreView(_r6).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.toggleModulo(modulo_r7.id, $event));
    });
    \u0275\u0275elementStart(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementStart(3, "small", 24);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const modulo_r7 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("checked", ctx_r3.isModuloSelecionado(modulo_r7.id));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", modulo_r7.nome, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", modulo_r7.chaveRota, ")");
  }
}
function PerfisModulosComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 8);
    \u0275\u0275listener("click", function PerfisModulosComponent_Conditional_11_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.fecharActionbar());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(1, "div", 9)(2, "div", 10)(3, "h3", 11);
    \u0275\u0275text(4, "Associar M\xF3dulos ao Perfil");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 12);
    \u0275\u0275listener("click", function PerfisModulosComponent_Conditional_11_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.fecharActionbar());
    });
    \u0275\u0275elementStart(6, "mat-icon");
    \u0275\u0275text(7, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 13)(9, "mat-form-field", 14)(10, "mat-label", 15);
    \u0275\u0275text(11, "Selecione o Perfil");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "mat-select", 16);
    \u0275\u0275twoWayListener("ngModelChange", function PerfisModulosComponent_Conditional_11_Template_mat_select_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.associacaoSelecionada.perfilId, $event) || (ctx_r3.associacaoSelecionada.perfilId = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("selectionChange", function PerfisModulosComponent_Conditional_11_Template_mat_select_selectionChange_12_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.onPerfilSelecionado($event.value));
    });
    \u0275\u0275repeaterCreate(13, PerfisModulosComponent_Conditional_11_For_14_Template, 2, 3, "mat-option", 17, _forTrack02);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(15, "label", 18);
    \u0275\u0275text(16, "Selecione os M\xF3dulos:");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "div", 19);
    \u0275\u0275repeaterCreate(18, PerfisModulosComponent_Conditional_11_For_19_Template, 5, 3, "mat-checkbox", 20, _forTrack02);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 21)(21, "button", 22);
    \u0275\u0275listener("click", function PerfisModulosComponent_Conditional_11_Template_button_click_21_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.fecharActionbar());
    });
    \u0275\u0275text(22, "Cancelar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "button", 2);
    \u0275\u0275listener("click", function PerfisModulosComponent_Conditional_11_Template_button_click_23_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.salvarAssociacao());
    });
    \u0275\u0275text(24, "Salvar Associa\xE7\xE3o");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.associacaoSelecionada.perfilId);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r3.listaPerfis());
    \u0275\u0275advance(5);
    \u0275\u0275repeater(ctx_r3.listaTodosModulos());
  }
}
var PerfisModulosComponent = class _PerfisModulosComponent {
  perfilService = inject(PerfisService);
  alertService = inject(AlertService);
  listaPerfis = signal([], ...ngDevMode ? [{ debugName: "listaPerfis" }] : []);
  listaTodosModulos = signal([], ...ngDevMode ? [{ debugName: "listaTodosModulos" }] : []);
  drawerAberto = signal(false, ...ngDevMode ? [{ debugName: "drawerAberto" }] : []);
  associacaoSelecionada = {
    perfilId: null,
    moduloIds: []
  };
  ngOnInit() {
    this.carregarPerfisEModulos();
  }
  carregarPerfisEModulos() {
    this.perfilService.listarPerfisComModulos().subscribe({
      next: (res) => this.listaPerfis.set(res),
      error: () => this.alertService.error("Erro ao carregar perfis.")
    });
    this.perfilService.listarTodosModulos().subscribe({
      next: (res) => this.listaTodosModulos.set(res),
      error: () => this.alertService.error("Erro ao carregar m\xF3dulos.")
    });
  }
  abrirActionbarAssociacao() {
    this.associacaoSelecionada = { perfilId: null, moduloIds: [] };
    this.drawerAberto.set(true);
  }
  fecharActionbar() {
    this.drawerAberto.set(false);
  }
  toggleModulo(moduloId, event) {
    if (event.checked) {
      if (!this.associacaoSelecionada.moduloIds.includes(moduloId)) {
        this.associacaoSelecionada.moduloIds.push(moduloId);
      }
    } else {
      this.associacaoSelecionada.moduloIds = this.associacaoSelecionada.moduloIds.filter((id) => id !== moduloId);
    }
  }
  isModuloSelecionado(moduloId) {
    return this.associacaoSelecionada.moduloIds.includes(moduloId);
  }
  salvarAssociacao() {
    const { perfilId, moduloIds } = this.associacaoSelecionada;
    if (!perfilId || !moduloIds || moduloIds.length === 0) {
      this.alertService.warning("Selecione um perfil e ao menos um m\xF3dulo.");
      return;
    }
    this.perfilService.associarModuloPerfil(perfilId, moduloIds).subscribe({
      next: () => {
        this.alertService.success("M\xF3dulos associados com sucesso!");
        this.fecharActionbar();
        this.carregarPerfisEModulos();
      },
      error: (err) => {
        const msg = err.error?.message || "Erro ao associar m\xF3dulos.";
        this.alertService.error(msg);
      }
    });
  }
  onPerfilSelecionado(perfilId) {
    const perfilEncontrado = this.listaPerfis().find((p) => p.id === perfilId);
    if (perfilEncontrado && perfilEncontrado.modulos) {
      this.associacaoSelecionada.moduloIds = perfilEncontrado.modulos.map((m) => m.id);
    } else {
      this.associacaoSelecionada.moduloIds = [];
    }
  }
  static \u0275fac = function PerfisModulosComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PerfisModulosComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PerfisModulosComponent, selectors: [["app-perfis-modulo"]], decls: 12, vars: 1, consts: [[1, "perfis-container"], [1, "header-action-row", 2, "display", "flex", "justify-content", "space-between", "align-items", "center", "margin-bottom", "20px"], ["mat-flat-button", "", "color", "primary", 3, "click"], ["displayMode", "flat", 1, "perfis-accordion"], [1, "custom-panel"], [1, "modulos-list", 2, "padding", "10px 0"], [2, "color", "#000000", "font-style", "italic"], ["matChipAvatar", ""], [1, "drawer-backdrop", 3, "click"], [1, "action-bar", "drawer-open"], [1, "drawer-header"], [2, "margin", "0"], ["mat-icon-button", "", 3, "click"], [1, "drawer-body"], ["appearance", "outline", 1, "full-width", 2, "margin-bottom", "16px"], [2, "color", "#e8f5e9"], [3, "ngModelChange", "selectionChange", "ngModel"], [3, "value"], [2, "display", "block", "font-weight", "500", "margin-bottom", "8px"], [2, "display", "flex", "flex-direction", "column", "gap", "8px", "background", "rgba(255, 255, 255, 0.05)", "padding", "12px", "border-radius", "8px", "border", "1px solid rgba(255, 255, 255, 0.1)"], [3, "checked"], [1, "drawer-footer"], ["mat-stroked-button", "", 3, "click"], [3, "change", "checked"], [2, "opacity", "0.7"]], template: function PerfisModulosComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2");
      \u0275\u0275text(3, "Gest\xE3o de Perfis e M\xF3dulos");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "button", 2);
      \u0275\u0275listener("click", function PerfisModulosComponent_Template_button_click_4_listener() {
        return ctx.abrirActionbarAssociacao();
      });
      \u0275\u0275elementStart(5, "mat-icon");
      \u0275\u0275text(6, "link");
      \u0275\u0275elementEnd();
      \u0275\u0275text(7, " Associar M\xF3dulo ao Perfil ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "mat-accordion", 3);
      \u0275\u0275repeaterCreate(9, PerfisModulosComponent_For_10_Template, 11, 4, "mat-expansion-panel", 4, _forTrack02);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(11, PerfisModulosComponent_Conditional_11_Template, 25, 1);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(9);
      \u0275\u0275repeater(ctx.listaPerfis());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.drawerAberto() ? 11 : -1);
    }
  }, dependencies: [
    CommonModule,
    FormsModule,
    NgControlStatus,
    NgModel,
    MatExpansionModule,
    MatAccordion,
    MatExpansionPanel,
    MatExpansionPanelHeader,
    MatExpansionPanelTitle,
    MatExpansionPanelDescription,
    MatButtonModule,
    MatButton,
    MatIconButton,
    MatIconModule,
    MatIcon,
    MatFormFieldModule,
    MatFormField,
    MatLabel,
    MatSelectModule,
    MatSelect,
    MatOption,
    MatChipsModule,
    MatChip,
    MatChipAvatar,
    MatChipSet,
    MatCheckboxModule,
    MatCheckbox
  ], styles: ['@charset "UTF-8";\n\n\n\n.mat-expansion-panel[_ngcontent-%COMP%] {\n  background-color: #e8f5e9 !important;\n  color: #000000 !important;\n  margin-bottom: 12px !important;\n  border-radius: 8px !important;\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15) !important;\n}\n.mat-expansion-panel[_ngcontent-%COMP%]   mat-expansion-panel-header[_ngcontent-%COMP%] {\n  color: #000000 !important;\n}\n.mat-expansion-panel[_ngcontent-%COMP%]   mat-expansion-panel-header[_ngcontent-%COMP%]   mat-panel-title[_ngcontent-%COMP%], \n.mat-expansion-panel[_ngcontent-%COMP%]   mat-expansion-panel-header[_ngcontent-%COMP%]   mat-panel-description[_ngcontent-%COMP%] {\n  color: #000000 !important;\n}\n.mat-expansion-panel[_ngcontent-%COMP%]   .modulos-list[_ngcontent-%COMP%] {\n}\n.mat-expansion-panel[_ngcontent-%COMP%]   .modulos-list[_ngcontent-%COMP%]     mat-chip {\n  background-color: #c8e6c9 !important;\n}\n.mat-expansion-panel[_ngcontent-%COMP%]   .modulos-list[_ngcontent-%COMP%]     mat-chip .mdc-evolution-chip__text-label, \n.mat-expansion-panel[_ngcontent-%COMP%]   .modulos-list[_ngcontent-%COMP%]     mat-chip .mat-mdc-chip-action-label, \n.mat-expansion-panel[_ngcontent-%COMP%]   .modulos-list[_ngcontent-%COMP%]     mat-chip span, \n.mat-expansion-panel[_ngcontent-%COMP%]   .modulos-list[_ngcontent-%COMP%]     mat-chip div {\n  color: #1b5e20 !important;\n  font-weight: 600 !important;\n}\n.mat-expansion-panel[_ngcontent-%COMP%]   .modulos-list[_ngcontent-%COMP%]     mat-chip mat-icon {\n  color: #1b5e20 !important;\n}\n.drawer-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100vw;\n  height: 100vh;\n  background-color: rgba(0, 0, 0, 0.6);\n  z-index: 1000;\n}\n.action-bar[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  right: -450px;\n  width: 450px;\n  max-width: 90vw;\n  height: 100vh;\n  background-color: #0d2818 !important;\n  box-shadow: -4px 0 16px rgba(0, 0, 0, 0.5);\n  z-index: 1001;\n  display: flex;\n  flex-direction: column;\n  transition: right 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);\n}\n.action-bar.drawer-open[_ngcontent-%COMP%] {\n  right: 0;\n}\n.action-bar[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], \n.action-bar[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], \n.action-bar[_ngcontent-%COMP%]   span[_ngcontent-%COMP%], \n.action-bar[_ngcontent-%COMP%]   mat-checkbox[_ngcontent-%COMP%] {\n  color: #e8f5e9 !important;\n}\n.action-bar[_ngcontent-%COMP%]   .drawer-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 20px;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.1);\n}\n.action-bar[_ngcontent-%COMP%]   .drawer-header[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  color: #e8f5e9 !important;\n}\n.action-bar[_ngcontent-%COMP%]   .drawer-body[_ngcontent-%COMP%] {\n  padding: 20px;\n  flex: 1;\n  overflow-y: auto;\n}\n.action-bar[_ngcontent-%COMP%]   .drawer-body[_ngcontent-%COMP%]   .full-width[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.action-bar[_ngcontent-%COMP%]   .drawer-footer[_ngcontent-%COMP%] {\n  padding: 20px;\n  border-top: 1px solid rgba(255, 255, 255, 0.1);\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n}\n.action-bar[_ngcontent-%COMP%]   .drawer-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  color: #e8f5e9 !important;\n  border-color: rgba(255, 255, 255, 0.3) !important;\n}\n/*# sourceMappingURL=perfis-modulos.component.css.map */'] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PerfisModulosComponent, [{
    type: Component,
    args: [{ selector: "app-perfis-modulo", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatExpansionModule,
      MatButtonModule,
      MatIconModule,
      MatFormFieldModule,
      MatSelectModule,
      MatChipsModule,
      MatCheckboxModule
    ], template: '<div class="perfis-container">\r\n  <div class="header-action-row" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">\r\n    <h2>Gest\xE3o de Perfis e M\xF3dulos</h2>\r\n    <button mat-flat-button color="primary" (click)="abrirActionbarAssociacao()">\r\n      <mat-icon>link</mat-icon> Associar M\xF3dulo ao Perfil\r\n    </button>\r\n  </div>\r\n\r\n  <!-- Acorde\xE3o de Perfis na tela principal -->\r\n  <mat-accordion class="perfis-accordion" displayMode="flat">\r\n    @for (perfil of listaPerfis(); track perfil.id) {\r\n      <mat-expansion-panel class="custom-panel">\r\n        <mat-expansion-panel-header>\r\n          <mat-panel-title>\r\n            <strong>{{ perfil.nome }}</strong> &nbsp; ({{ perfil.codigo }})\r\n          </mat-panel-title>\r\n          <mat-panel-description>\r\n            {{ perfil.modulos?.length || 0 }} m\xF3dulo(s) associado(s)\r\n          </mat-panel-description>\r\n        </mat-expansion-panel-header>\r\n\r\n        <div class="modulos-list" style="padding: 10px 0;">\r\n          @if (perfil.modulos && perfil.modulos.length > 0) {\r\n            <mat-chip-set>\r\n              @for (modulo of perfil.modulos; track modulo.id) {\r\n                <mat-chip>\r\n                  <mat-icon matChipAvatar>extension</mat-icon>\r\n                  {{ modulo.nome }} ({{ modulo.chaveRota }})\r\n                </mat-chip>\r\n              }\r\n            </mat-chip-set>\r\n          } @else {\r\n            <p style="color: #000000; font-style: italic;">Nenhum m\xF3dulo associado a este perfil.</p>\r\n          }\r\n        </div>\r\n      </mat-expansion-panel>\r\n    }\r\n  </mat-accordion>\r\n\r\n  <!-- Action Bar Lateral com Sele\xE7\xE3o de Perfil e Checkboxes -->\r\n  @if (drawerAberto()) {\r\n    <div class="drawer-backdrop" (click)="fecharActionbar()"></div>\r\n    <div class="action-bar drawer-open">\r\n\r\n      <div class="drawer-header">\r\n        <h3 style="margin: 0;">Associar M\xF3dulos ao Perfil</h3>\r\n        <button mat-icon-button (click)="fecharActionbar()">\r\n          <mat-icon>close</mat-icon>\r\n        </button>\r\n      </div>\r\n\r\n      <div class="drawer-body">\r\n        <mat-form-field appearance="outline" class="full-width" style="margin-bottom: 16px;">\r\n          <mat-label style="color: #e8f5e9;">Selecione o Perfil</mat-label>\r\n          <mat-select [(ngModel)]="associacaoSelecionada.perfilId"\r\n                      (selectionChange)="onPerfilSelecionado($event.value)">\r\n            @for (perfil of listaPerfis(); track perfil.id) {\r\n              <mat-option [value]="perfil.id">{{ perfil.nome }} ({{ perfil.codigo }})</mat-option>\r\n            }\r\n          </mat-select>\r\n        </mat-form-field>\r\n\r\n        <label style="display: block; font-weight: 500; margin-bottom: 8px;">Selecione os M\xF3dulos:</label>\r\n        <div style="display: flex; flex-direction: column; gap: 8px; background: rgba(255, 255, 255, 0.05); padding: 12px; border-radius: 8px; border: 1px solid rgba(255, 255, 255, 0.1);">\r\n          @for (modulo of listaTodosModulos(); track modulo.id) {\r\n            <mat-checkbox [checked]="isModuloSelecionado(modulo.id)"\r\n                          (change)="toggleModulo(modulo.id, $event)">\r\n              <span>{{ modulo.nome }} <small style="opacity: 0.7;">({{ modulo.chaveRota }})</small></span>\r\n            </mat-checkbox>\r\n          }\r\n        </div>\r\n      </div>\r\n\r\n      <div class="drawer-footer">\r\n        <button mat-stroked-button (click)="fecharActionbar()">Cancelar</button>\r\n        <button mat-flat-button color="primary" (click)="salvarAssociacao()">Salvar Associa\xE7\xE3o</button>\r\n      </div>\r\n\r\n    </div>\r\n  }\r\n</div>\r\n', styles: ['@charset "UTF-8";\n\n/* src/app/pages/operacoes/components/manutencao-perfil.component/perfis-modulos.component.scss */\n.mat-expansion-panel {\n  background-color: #e8f5e9 !important;\n  color: #000000 !important;\n  margin-bottom: 12px !important;\n  border-radius: 8px !important;\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15) !important;\n}\n.mat-expansion-panel mat-expansion-panel-header {\n  color: #000000 !important;\n}\n.mat-expansion-panel mat-expansion-panel-header mat-panel-title,\n.mat-expansion-panel mat-expansion-panel-header mat-panel-description {\n  color: #000000 !important;\n}\n.mat-expansion-panel .modulos-list {\n}\n.mat-expansion-panel .modulos-list ::ng-deep mat-chip {\n  background-color: #c8e6c9 !important;\n}\n.mat-expansion-panel .modulos-list ::ng-deep mat-chip .mdc-evolution-chip__text-label,\n.mat-expansion-panel .modulos-list ::ng-deep mat-chip .mat-mdc-chip-action-label,\n.mat-expansion-panel .modulos-list ::ng-deep mat-chip span,\n.mat-expansion-panel .modulos-list ::ng-deep mat-chip div {\n  color: #1b5e20 !important;\n  font-weight: 600 !important;\n}\n.mat-expansion-panel .modulos-list ::ng-deep mat-chip mat-icon {\n  color: #1b5e20 !important;\n}\n.drawer-backdrop {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100vw;\n  height: 100vh;\n  background-color: rgba(0, 0, 0, 0.6);\n  z-index: 1000;\n}\n.action-bar {\n  position: fixed;\n  top: 0;\n  right: -450px;\n  width: 450px;\n  max-width: 90vw;\n  height: 100vh;\n  background-color: #0d2818 !important;\n  box-shadow: -4px 0 16px rgba(0, 0, 0, 0.5);\n  z-index: 1001;\n  display: flex;\n  flex-direction: column;\n  transition: right 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);\n}\n.action-bar.drawer-open {\n  right: 0;\n}\n.action-bar h3,\n.action-bar label,\n.action-bar span,\n.action-bar mat-checkbox {\n  color: #e8f5e9 !important;\n}\n.action-bar .drawer-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 20px;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.1);\n}\n.action-bar .drawer-header button {\n  color: #e8f5e9 !important;\n}\n.action-bar .drawer-body {\n  padding: 20px;\n  flex: 1;\n  overflow-y: auto;\n}\n.action-bar .drawer-body .full-width {\n  width: 100%;\n}\n.action-bar .drawer-footer {\n  padding: 20px;\n  border-top: 1px solid rgba(255, 255, 255, 0.1);\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n}\n.action-bar .drawer-footer button {\n  color: #e8f5e9 !important;\n  border-color: rgba(255, 255, 255, 0.3) !important;\n}\n/*# sourceMappingURL=perfis-modulos.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PerfisModulosComponent, { className: "PerfisModulosComponent", filePath: "src/app/pages/operacoes/components/manutencao-perfil.component/perfis-modulos.componen.ts", lineNumber: 31 });
})();

// src/app/pages/operacoes/components/modulo-cadastro.component/modulo-cadastro.component.ts
var _forTrack03 = ($index, $item) => $item.id;
function ModuloCadastroComponent_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5)(1, "strong", 7);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 8);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const modulo_r1 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(modulo_r1.nome);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Rota: ", modulo_r1.chaveRota);
  }
}
function ModuloCadastroComponent_ForEmpty_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 6);
    \u0275\u0275text(1, "Nenhum m\xF3dulo cadastrado.");
    \u0275\u0275elementEnd();
  }
}
function ModuloCadastroComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9);
    \u0275\u0275listener("click", function ModuloCadastroComponent_Conditional_12_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.fecharActionbar());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(1, "div", 10)(2, "div", 11)(3, "h3", 12);
    \u0275\u0275text(4, "Novo M\xF3dulo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 13);
    \u0275\u0275listener("click", function ModuloCadastroComponent_Conditional_12_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.fecharActionbar());
    });
    \u0275\u0275elementStart(6, "mat-icon");
    \u0275\u0275text(7, "close");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 14)(9, "mat-form-field", 15)(10, "mat-label", 16);
    \u0275\u0275text(11, "Nome do M\xF3dulo");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "input", 17);
    \u0275\u0275twoWayListener("ngModelChange", function ModuloCadastroComponent_Conditional_12_Template_input_ngModelChange_12_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.novoModulo.nomeModulo, $event) || (ctx_r2.novoModulo.nomeModulo = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "mat-form-field", 18)(14, "mat-label", 16);
    \u0275\u0275text(15, "Chave da Rota");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "input", 19);
    \u0275\u0275twoWayListener("ngModelChange", function ModuloCadastroComponent_Conditional_12_Template_input_ngModelChange_16_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.novoModulo.chaveRota, $event) || (ctx_r2.novoModulo.chaveRota = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(17, "mat-form-field", 18)(18, "mat-label", 16);
    \u0275\u0275text(19, "Descri\xE7\xE3o da Rota");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "input", 20);
    \u0275\u0275twoWayListener("ngModelChange", function ModuloCadastroComponent_Conditional_12_Template_input_ngModelChange_20_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.novoModulo.descricao, $event) || (ctx_r2.novoModulo.descricao = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(21, "div", 21)(22, "button", 22);
    \u0275\u0275listener("click", function ModuloCadastroComponent_Conditional_12_Template_button_click_22_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.fecharActionbar());
    });
    \u0275\u0275text(23, "Cancelar");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "button", 3);
    \u0275\u0275listener("click", function ModuloCadastroComponent_Conditional_12_Template_button_click_24_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.salvarModulo());
    });
    \u0275\u0275text(25, "Salvar");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.novoModulo.nomeModulo);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.novoModulo.chaveRota);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.novoModulo.descricao);
  }
}
var ModuloCadastroComponent = class _ModuloCadastroComponent {
  perfisService = inject(PerfisService);
  manutencaoService = inject(ManutencaoService);
  alertService = inject(AlertService);
  listaModulos = signal([], ...ngDevMode ? [{ debugName: "listaModulos" }] : []);
  drawerAberto = signal(false, ...ngDevMode ? [{ debugName: "drawerAberto" }] : []);
  novoModulo = {
    nomeModulo: "",
    chaveRota: "",
    descricao: ""
  };
  ngOnInit() {
    this.carregarModulos();
  }
  carregarModulos() {
    this.perfisService.listarTodosModulos().subscribe({
      next: (res) => this.listaModulos.set(res),
      error: () => this.alertService.error("Erro ao carregar m\xF3dulos.")
    });
  }
  abrirActionbar() {
    this.novoModulo = { nomeModulo: "", chaveRota: "", descricao: "" };
    this.drawerAberto.set(true);
  }
  fecharActionbar() {
    this.drawerAberto.set(false);
  }
  salvarModulo() {
    if (!this.novoModulo.nomeModulo || !this.novoModulo.chaveRota) {
      this.alertService.warning("Preencha todos os campos.");
      return;
    }
    this.manutencaoService.cadastrarModulo(this.novoModulo).subscribe({
      next: () => {
        this.alertService.success("M\xF3dulo cadastrado com sucesso!");
        this.fecharActionbar();
        this.carregarModulos();
      },
      error: (err) => {
        console.log(err);
        const msg = err.error.detail || "Erro ao cadastrar m\xF3dulo.";
        this.alertService.error(msg);
      }
    });
  }
  static \u0275fac = function ModuloCadastroComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ModuloCadastroComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ModuloCadastroComponent, selectors: [["app-modulo-cadastro"]], decls: 13, vars: 2, consts: [[1, "perfis-container"], [1, "header-action-row", 2, "display", "flex", "justify-content", "space-between", "align-items", "center", "margin-bottom", "20px"], [2, "color", "#fff", "margin", "0"], ["mat-flat-button", "", "color", "primary", 3, "click"], [2, "display", "grid", "grid-template-columns", "repeat(auto-fill, minmax(280px, 1fr))", "gap", "15px"], [2, "background", "#e8f5e9", "padding", "16px", "border-radius", "8px", "border-left", "5px solid #2e7d32", "box-shadow", "0 2px 4px rgba(0,0,0,0.1)"], [2, "color", "#fff", "font-style", "italic"], [2, "color", "#1b5e20", "font-size", "16px", "display", "block", "margin-bottom", "4px"], [2, "color", "#388e3c", "font-size", "13px"], [1, "drawer-backdrop", 3, "click"], [1, "action-bar", "drawer-open"], [1, "drawer-header"], [2, "margin", "0", "color", "#e8f5e9"], ["mat-icon-button", "", 3, "click"], [1, "drawer-body"], ["appearance", "outline", 1, "full-width", 2, "margin-bottom", "16px"], [2, "color", "#e8f5e9"], ["matInput", "", "placeholder", "Ex: Relat\xF3rios", 3, "ngModelChange", "ngModel"], ["appearance", "outline", 1, "full-width"], ["matInput", "", "placeholder", "Ex: /relatorios", 3, "ngModelChange", "ngModel"], ["matInput", "", "placeholder", "Ex: Destinado a consulta de propriedade", 3, "ngModelChange", "ngModel"], [1, "drawer-footer"], ["mat-stroked-button", "", 3, "click"]], template: function ModuloCadastroComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "h2", 2);
      \u0275\u0275text(3, "Gest\xE3o de M\xF3dulos");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "button", 3);
      \u0275\u0275listener("click", function ModuloCadastroComponent_Template_button_click_4_listener() {
        return ctx.abrirActionbar();
      });
      \u0275\u0275elementStart(5, "mat-icon");
      \u0275\u0275text(6, "add");
      \u0275\u0275elementEnd();
      \u0275\u0275text(7, " Cadastrar M\xF3dulo ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(8, "div", 4);
      \u0275\u0275repeaterCreate(9, ModuloCadastroComponent_For_10_Template, 5, 2, "div", 5, _forTrack03, false, ModuloCadastroComponent_ForEmpty_11_Template, 2, 0, "p", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(12, ModuloCadastroComponent_Conditional_12_Template, 26, 3);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275advance(9);
      \u0275\u0275repeater(ctx.listaModulos());
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.drawerAberto() ? 12 : -1);
    }
  }, dependencies: [CommonModule, FormsModule, DefaultValueAccessor, NgControlStatus, NgModel, MatButtonModule, MatButton, MatIconButton, MatIconModule, MatIcon, MatFormFieldModule, MatFormField, MatLabel, MatInputModule, MatInput], styles: ["\n\n.drawer-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100vw;\n  height: 100vh;\n  background-color: rgba(0, 0, 0, 0.6);\n  z-index: 1000;\n}\n.action-bar[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 0;\n  right: -450px;\n  width: 450px;\n  max-width: 90vw;\n  height: 100vh;\n  background-color: #0d2818 !important;\n  box-shadow: -4px 0 16px rgba(0, 0, 0, 0.5);\n  z-index: 1001;\n  display: flex;\n  flex-direction: column;\n  transition: right 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);\n}\n.action-bar.drawer-open[_ngcontent-%COMP%] {\n  right: 0;\n}\n.action-bar[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], \n.action-bar[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], \n.action-bar[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #e8f5e9 !important;\n}\n.action-bar[_ngcontent-%COMP%]   .drawer-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 20px;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.1);\n}\n.action-bar[_ngcontent-%COMP%]   .drawer-header[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  color: #e8f5e9 !important;\n}\n.action-bar[_ngcontent-%COMP%]   .drawer-body[_ngcontent-%COMP%] {\n  padding: 20px;\n  flex: 1;\n  overflow-y: auto;\n}\n.action-bar[_ngcontent-%COMP%]   .drawer-body[_ngcontent-%COMP%]   .full-width[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.action-bar[_ngcontent-%COMP%]   .drawer-footer[_ngcontent-%COMP%] {\n  padding: 20px;\n  border-top: 1px solid rgba(255, 255, 255, 0.1);\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n}\n.action-bar[_ngcontent-%COMP%]   .drawer-footer[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  color: #e8f5e9 !important;\n  border-color: rgba(255, 255, 255, 0.3) !important;\n}\n/*# sourceMappingURL=modulo-cadastro.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ModuloCadastroComponent, [{
    type: Component,
    args: [{ selector: "app-modulo-cadastro", standalone: true, imports: [
      CommonModule,
      FormsModule,
      MatButtonModule,
      MatIconModule,
      MatFormFieldModule,
      MatInputModule
    ], template: '<div class="perfis-container">\r\n  <div class="header-action-row" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">\r\n    <h2 style="color: #fff; margin: 0;">Gest\xE3o de M\xF3dulos</h2>\r\n    <button mat-flat-button color="primary" (click)="abrirActionbar()">\r\n      <mat-icon>add</mat-icon> Cadastrar M\xF3dulo\r\n    </button>\r\n  </div>\r\n\r\n  <!-- LISTA DE M\xD3DULOS CADASTRADOS -->\r\n  <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 15px;">\r\n    @for (modulo of listaModulos(); track modulo.id) {\r\n      <div style="background: #e8f5e9; padding: 16px; border-radius: 8px; border-left: 5px solid #2e7d32; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">\r\n        <strong style="color: #1b5e20; font-size: 16px; display: block; margin-bottom: 4px;">{{ modulo.nome }}</strong>\r\n        <span style="color: #388e3c; font-size: 13px;">Rota: {{ modulo.chaveRota }}</span>\r\n      </div>\r\n    } @empty {\r\n      <p style="color: #fff; font-style: italic;">Nenhum m\xF3dulo cadastrado.</p>\r\n    }\r\n  </div>\r\n\r\n  <!-- ACTION BAR LATERAL -->\r\n  @if (drawerAberto()) {\r\n    <div class="drawer-backdrop" (click)="fecharActionbar()"></div>\r\n    <div class="action-bar drawer-open">\r\n\r\n      <div class="drawer-header">\r\n        <h3 style="margin: 0; color: #e8f5e9;">Novo M\xF3dulo</h3>\r\n        <button mat-icon-button (click)="fecharActionbar()">\r\n          <mat-icon>close</mat-icon>\r\n        </button>\r\n      </div>\r\n\r\n      <div class="drawer-body">\r\n        <mat-form-field appearance="outline" class="full-width" style="margin-bottom: 16px;">\r\n          <mat-label style="color: #e8f5e9;">Nome do M\xF3dulo</mat-label>\r\n          <input matInput [(ngModel)]="novoModulo.nomeModulo" placeholder="Ex: Relat\xF3rios" />\r\n        </mat-form-field>\r\n\r\n        <mat-form-field appearance="outline" class="full-width">\r\n          <mat-label style="color: #e8f5e9;">Chave da Rota</mat-label>\r\n          <input matInput [(ngModel)]="novoModulo.chaveRota" placeholder="Ex: /relatorios" />\r\n        </mat-form-field>\r\n\r\n        <mat-form-field appearance="outline" class="full-width">\r\n          <mat-label style="color: #e8f5e9;">Descri\xE7\xE3o da Rota</mat-label>\r\n          <input matInput [(ngModel)]="novoModulo.descricao" placeholder="Ex: Destinado a consulta de propriedade" />\r\n        </mat-form-field>\r\n      </div>\r\n\r\n      <div class="drawer-footer">\r\n        <button mat-stroked-button (click)="fecharActionbar()">Cancelar</button>\r\n        <button mat-flat-button color="primary" (click)="salvarModulo()">Salvar</button>\r\n      </div>\r\n\r\n    </div>\r\n  }\r\n</div>\r\n', styles: ["/* src/app/pages/operacoes/components/modulo-cadastro.component/modulo-cadastro.component.scss */\n.drawer-backdrop {\n  position: fixed;\n  top: 0;\n  left: 0;\n  width: 100vw;\n  height: 100vh;\n  background-color: rgba(0, 0, 0, 0.6);\n  z-index: 1000;\n}\n.action-bar {\n  position: fixed;\n  top: 0;\n  right: -450px;\n  width: 450px;\n  max-width: 90vw;\n  height: 100vh;\n  background-color: #0d2818 !important;\n  box-shadow: -4px 0 16px rgba(0, 0, 0, 0.5);\n  z-index: 1001;\n  display: flex;\n  flex-direction: column;\n  transition: right 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);\n}\n.action-bar.drawer-open {\n  right: 0;\n}\n.action-bar h3,\n.action-bar label,\n.action-bar span {\n  color: #e8f5e9 !important;\n}\n.action-bar .drawer-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 20px;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.1);\n}\n.action-bar .drawer-header button {\n  color: #e8f5e9 !important;\n}\n.action-bar .drawer-body {\n  padding: 20px;\n  flex: 1;\n  overflow-y: auto;\n}\n.action-bar .drawer-body .full-width {\n  width: 100%;\n}\n.action-bar .drawer-footer {\n  padding: 20px;\n  border-top: 1px solid rgba(255, 255, 255, 0.1);\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n}\n.action-bar .drawer-footer button {\n  color: #e8f5e9 !important;\n  border-color: rgba(255, 255, 255, 0.3) !important;\n}\n/*# sourceMappingURL=modulo-cadastro.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ModuloCadastroComponent, { className: "ModuloCadastroComponent", filePath: "src/app/pages/operacoes/components/modulo-cadastro.component/modulo-cadastro.component.ts", lineNumber: 23 });
})();

// src/app/pages/operacoes/operacoes.component/operacoes.component.ts
function OperacoesComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 0);
    \u0275\u0275text(1, "Carregando perfil\u2026");
    \u0275\u0275elementEnd();
  }
}
function OperacoesComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 1);
    \u0275\u0275text(1, "Seu perfil n\xE3o permite acessar Opera\xE7\xF5es.");
    \u0275\u0275elementEnd();
  }
}
function OperacoesComponent_Conditional_2_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-manutencao-usuario");
  }
}
function OperacoesComponent_Conditional_2_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-manutencao-empresa");
  }
}
function OperacoesComponent_Conditional_2_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-modulo-cadastro");
  }
}
function OperacoesComponent_Conditional_2_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-perfis-modulo");
  }
}
function OperacoesComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "h2");
    \u0275\u0275text(2, "Painel de Opera\xE7\xF5es e Manuten\xE7\xE3o");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 3)(4, "button", 4);
    \u0275\u0275listener("click", function OperacoesComponent_Conditional_2_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selecionarAba("usuarios"));
    });
    \u0275\u0275elementStart(5, "mat-icon");
    \u0275\u0275text(6, "group");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " Usu\xE1rios ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "button", 4);
    \u0275\u0275listener("click", function OperacoesComponent_Conditional_2_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selecionarAba("empresas"));
    });
    \u0275\u0275elementStart(9, "mat-icon");
    \u0275\u0275text(10, "business");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11, " Empresas ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 4);
    \u0275\u0275listener("click", function OperacoesComponent_Conditional_2_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selecionarAba("modulos"));
    });
    \u0275\u0275elementStart(13, "mat-icon");
    \u0275\u0275text(14, "business");
    \u0275\u0275elementEnd();
    \u0275\u0275text(15, " M\xF3dulos ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "button", 4);
    \u0275\u0275listener("click", function OperacoesComponent_Conditional_2_Template_button_click_16_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.selecionarAba("perfis"));
    });
    \u0275\u0275elementStart(17, "mat-icon");
    \u0275\u0275text(18, "security");
    \u0275\u0275elementEnd();
    \u0275\u0275text(19, " Perfis e M\xF3dulos ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 5);
    \u0275\u0275conditionalCreate(21, OperacoesComponent_Conditional_2_Conditional_21_Template, 1, 0, "app-manutencao-usuario");
    \u0275\u0275conditionalCreate(22, OperacoesComponent_Conditional_2_Conditional_22_Template, 1, 0, "app-manutencao-empresa");
    \u0275\u0275conditionalCreate(23, OperacoesComponent_Conditional_2_Conditional_23_Template, 1, 0, "app-modulo-cadastro");
    \u0275\u0275conditionalCreate(24, OperacoesComponent_Conditional_2_Conditional_24_Template, 1, 0, "app-perfis-modulo");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275classProp("active", ctx_r1.abaAtiva() === "usuarios");
    \u0275\u0275advance(4);
    \u0275\u0275classProp("active", ctx_r1.abaAtiva() === "empresas");
    \u0275\u0275advance(4);
    \u0275\u0275classProp("active", ctx_r1.abaAtiva() === "modulos");
    \u0275\u0275advance(4);
    \u0275\u0275classProp("active", ctx_r1.abaAtiva() === "perfis");
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r1.abaAtiva() === "usuarios" ? 21 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.abaAtiva() === "empresas" ? 22 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.abaAtiva() === "modulos" ? 23 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.abaAtiva() === "perfis" ? 24 : -1);
  }
}
var OperacoesComponent = class _OperacoesComponent {
  pessoaService = inject(PessoaService);
  abaAtiva = signal("perfis", ...ngDevMode ? [{ debugName: "abaAtiva" }] : []);
  selecionarAba(aba) {
    this.abaAtiva.set(aba);
  }
  static \u0275fac = function OperacoesComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _OperacoesComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OperacoesComponent, selectors: [["app-operacoes"]], decls: 3, vars: 1, consts: [["role", "status"], ["role", "alert"], [1, "operacoes-wrapper"], [1, "operacoes-tabs"], ["mat-button", "", 3, "click"], [1, "tab-content-container"]], template: function OperacoesComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, OperacoesComponent_Conditional_0_Template, 2, 0, "p", 0)(1, OperacoesComponent_Conditional_1_Template, 2, 0, "p", 1)(2, OperacoesComponent_Conditional_2_Template, 25, 12, "div", 2);
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.pessoaService.carregandoPerfil() ? 0 : !ctx.pessoaService.podeOperar() ? 1 : 2);
    }
  }, dependencies: [
    CommonModule,
    MatButtonModule,
    MatButton,
    MatIconModule,
    MatIcon,
    ManutencaoUsuarioComponent,
    ManutencaoEmpresaComponent,
    PerfisModulosComponent,
    ModuloCadastroComponent
  ], styles: ["\n\n.operacoes-wrapper[_ngcontent-%COMP%] {\n  padding: 24px;\n  color: var(--white);\n}\n.operacoes-wrapper[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-family: var(--font-display);\n  color: var(--lima);\n  margin-bottom: 20px;\n}\n.operacoes-wrapper[_ngcontent-%COMP%]   .operacoes-tabs[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  margin-bottom: 20px;\n  background: var(--carbon-2);\n  padding: 10px;\n  border-radius: 8px;\n  border: 1px solid var(--white-12);\n}\n.operacoes-wrapper[_ngcontent-%COMP%]   .operacoes-tabs[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  color: var(--white-70) !important;\n  font-weight: 600;\n  border-radius: 6px;\n  transition: all 0.2s ease-in-out;\n}\n.operacoes-wrapper[_ngcontent-%COMP%]   .operacoes-tabs[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  margin-right: 6px;\n}\n.operacoes-wrapper[_ngcontent-%COMP%]   .operacoes-tabs[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.05);\n  color: var(--white) !important;\n}\n.operacoes-wrapper[_ngcontent-%COMP%]   .operacoes-tabs[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%] {\n  background: var(--lima) !important;\n  color: var(--carbon-0) !important;\n}\n.operacoes-wrapper[_ngcontent-%COMP%]   .tab-content-container[_ngcontent-%COMP%] {\n  background: var(--carbon-2);\n  border: 1px solid var(--white-12);\n  border-radius: 12px;\n  padding: 24px;\n  min-height: 400px;\n}\n/*# sourceMappingURL=operacoes.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OperacoesComponent, [{
    type: Component,
    args: [{ selector: "app-operacoes", standalone: true, imports: [
      CommonModule,
      MatButtonModule,
      MatIconModule,
      ManutencaoUsuarioComponent,
      ManutencaoEmpresaComponent,
      PerfisModulosComponent,
      ModuloCadastroComponent
    ], template: `@if (pessoaService.carregandoPerfil()) {
  <p role="status">Carregando perfil\u2026</p>
} @else if (!pessoaService.podeOperar()) {
  <p role="alert">Seu perfil n\xE3o permite acessar Opera\xE7\xF5es.</p>
} @else {
<div class="operacoes-wrapper">
  <h2>Painel de Opera\xE7\xF5es e Manuten\xE7\xE3o</h2>

  <!-- Barra de Navega\xE7\xE3o customizada em bot\xF5es (Limpa e sem erros do Angular Material) -->
  <div class="operacoes-tabs">
    <button
      mat-button
      [class.active]="abaAtiva() === 'usuarios'"
      (click)="selecionarAba('usuarios')">
      <mat-icon>group</mat-icon> Usu\xE1rios
    </button>

    <button
      mat-button
      [class.active]="abaAtiva() === 'empresas'"
      (click)="selecionarAba('empresas')">
      <mat-icon>business</mat-icon> Empresas
    </button>

    <button
      mat-button
      [class.active]="abaAtiva() === 'modulos'"
      (click)="selecionarAba('modulos')">
      <mat-icon>business</mat-icon> M\xF3dulos
    </button>


    <button
      mat-button
      [class.active]="abaAtiva() === 'perfis'"
      (click)="selecionarAba('perfis')">
      <mat-icon>security</mat-icon> Perfis e M\xF3dulos
    </button>
  </div>

  <!-- Renderiza\xE7\xE3o condicional direta e limpa -->
  <div class="tab-content-container">
    @if (abaAtiva() === 'usuarios') {
      <app-manutencao-usuario></app-manutencao-usuario>
    }

    @if (abaAtiva() === 'empresas') {
      <app-manutencao-empresa></app-manutencao-empresa>
    }

    @if (abaAtiva() === 'modulos') {
      <app-modulo-cadastro></app-modulo-cadastro>
    }

    @if (abaAtiva() === 'perfis') {
      <app-perfis-modulo></app-perfis-modulo>
    }
  </div>
</div>

}\r
`, styles: ["/* src/app/pages/operacoes/operacoes.component/operacoes.component.scss */\n.operacoes-wrapper {\n  padding: 24px;\n  color: var(--white);\n}\n.operacoes-wrapper h2 {\n  font-family: var(--font-display);\n  color: var(--lima);\n  margin-bottom: 20px;\n}\n.operacoes-wrapper .operacoes-tabs {\n  display: flex;\n  gap: 12px;\n  margin-bottom: 20px;\n  background: var(--carbon-2);\n  padding: 10px;\n  border-radius: 8px;\n  border: 1px solid var(--white-12);\n}\n.operacoes-wrapper .operacoes-tabs button {\n  color: var(--white-70) !important;\n  font-weight: 600;\n  border-radius: 6px;\n  transition: all 0.2s ease-in-out;\n}\n.operacoes-wrapper .operacoes-tabs button mat-icon {\n  margin-right: 6px;\n}\n.operacoes-wrapper .operacoes-tabs button:hover {\n  background: rgba(255, 255, 255, 0.05);\n  color: var(--white) !important;\n}\n.operacoes-wrapper .operacoes-tabs button.active {\n  background: var(--lima) !important;\n  color: var(--carbon-0) !important;\n}\n.operacoes-wrapper .tab-content-container {\n  background: var(--carbon-2);\n  border: 1px solid var(--white-12);\n  border-radius: 12px;\n  padding: 24px;\n  min-height: 400px;\n}\n/*# sourceMappingURL=operacoes.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OperacoesComponent, { className: "OperacoesComponent", filePath: "src/app/pages/operacoes/operacoes.component/operacoes.component.ts", lineNumber: 28 });
})();
export {
  OperacoesComponent
};
//# sourceMappingURL=chunk-WHF63REX.mjs.map
