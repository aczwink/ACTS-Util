/**
 * ACTS-Util
 * Copyright (C) 2021-2026 Amir Czwink (amir130@hotmail.de)
 * 
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 * 
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU Affero General Public License for more details.
 * 
 * You should have received a copy of the GNU Affero General Public License
 * along with this program.  If not, see <http://www.gnu.org/licenses/>.
 * */

function GreatestCommonDivisor(a: number, b: number): number
{
    if(b == 0)
        return a;
    return GreatestCommonDivisor(b, a % b);
}

function Reduce(num: number, den: number)
{
    const gcd = GreatestCommonDivisor(num, den);
    return new Fraction( num / gcd, den / gcd);
}

export class Fraction
{
    constructor(num: number, den: number)
    {
        const gcd = GreatestCommonDivisor(num, den);
        this._num = num / gcd;
        this._den = den / gcd;
    }

    //Properties
    public get den()
    {
        return this._den;
    }

    public get num()
    {
        return this._num;
    }

    //Public methods
    public Add(rhs: Fraction)
    {
        return Reduce(this._num * rhs._den + rhs._num * this._den, this._den * rhs._den);
    }

    public Equals(other: Fraction)
    {
        return (this._num === other._num) && (this._den === other._den);
    }

    public Eval()
    {
        return this._num / this._den;
    }

    public IsLessThan(other: Fraction)
    {
        return this.Eval() < other.Eval();
    }

    public IsGreaterThan(other: Fraction)
    {
        return other.IsLessThan(this);
    }

    public IsGreaterThanOrEqual(other: Fraction)
    {
        return other.IsLessThan(this) || this.Equals(other);
    }

    public Min(other: Fraction)
    {
        if(this.Eval() < other.Eval())
            return this;
        return other;
    }

    public Multiply(other: Fraction)
    {
        return Reduce(this.num * other.num, this.den * other.den);
    }

    public Negated(): Fraction
    {
        return new Fraction(-this._num, this._den);
    }

    public Scale(factor: number): Fraction
    {
        return Reduce(this._num * factor, this._den);
    }

    public Subtract(minuend: Fraction)
    {
        return this.Add(minuend.Negated());
    }

    public ToString()
    {
        return this._num + "/" + this._den;
    }

    //State
    private _num: number;
    private _den: number;
}