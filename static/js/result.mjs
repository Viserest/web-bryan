// Copyright (C) 2026  Seth Cooper (sethicus@proton.me)
// This program is free software; you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation; either version 2 of the License, or
// (at your option) any later version.
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
// You should have received a copy of the GNU General Public License along
// with this program; if not, see <https://www.gnu.org/licenses/>.
/**  Result like rust. */
export class Result {
    result;
    constructor(result) {
        this.result = result;
    }
    /**  Get underlying ResultValue. */    get d() {
        return this.result;
    }
    /**  Create Result that is Ok. */    static ok(value) {
        return new Result({
            ok: true,
            value: value
        });
    }
    /**  Create Result that is Err. */    static err(error) {
        return new Result({
            ok: false,
            error: error
        });
    }
    /**  Convert Result<T, E> into Result<U, E> where U is the new value's type. Only works if Result is Ok. */    andThen(fn) {
        if (this.result.ok) return new Result({
            ok: true,
            value: fn(this.result.value)
        });
        return new Result(this.result);
    }
    /**  Convert Result<T, E> into Result<T, U> where U is the new error's type. Only works if Result is Err. */    mapErr(fn) {
        if (this.result.ok) return new Result(this.result);
        return new Result({
            ok: false,
            error: fn(this.result.error)
        });
    }
}

export const Ok = value => Result.ok(value);

export const Err = error => Result.err(error);

/**  Option like rust. */ export class Option {
    option;
    constructor(option) {
        this.option = option;
    }
    /**  Get underlying OptionValue. */    get d() {
        return this.option;
    }
    /**  Create Option that is Some. */    static some(value) {
        return new Option({
            some: true,
            value: value
        });
    }
    /**  Create Option that is None. */    static none() {
        return new Option({
            some: false
        });
    }
    /**  Convert Option<T> into Option<U> where U is the new value's type. Only works if Option is Some. */    andThen(fn) {
        if (this.option.some) return new Option({
            some: true,
            value: fn(this.option.value)
        });
        return new Option(this.option);
    }
}

export const Some = value => Option.some(value);

export const None = () => Option.none();
