/**
 * ACTS-Util
 * Copyright (C) 2020-2026 Amir Czwink (amir130@hotmail.de)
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

import { Expect, It } from "@aczwink/acts-util-test";
import { Duration } from "@aczwink/acts-util-core";

It("Minutes", () => {
    const d = new Duration(60 * 1000);
    const s = d.toString();

    Expect(s).ToBe("1 min");
});

It("Keeps all days in durations longer than a year", () => {
    const day = Duration.OneDay().milliseconds;
    const d = new Duration(366 * day + 2 * 60 * 60 * 1000 + 3004);

    Expect(d.toString()).ToBe("366 days 2 h 3 s 4 ms");
    Expect(d.ToStringWithSecondPrecision()).ToBe("366 days 2 h 3 s");
});

It("Keeps 1461 days distinct from zero", () => {
    const d = new Duration(1461 * Duration.OneDay().milliseconds);

    Expect(d.toString()).ToBe("1461 days");
    Expect(d.ToStringWithSecondPrecision()).ToBe("1461 days");
});